import asyncio
from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter, HTTPException, Query, Request

from agents.observer import ObserverAgent
from database.db import db
from services.websocket_manager import manager

router = APIRouter()
observer = ObserverAgent()


def _iso_now() -> str:
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def _parse_iso(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except Exception:
        return None


def _safe_step_status(step: dict[str, Any]) -> str:
    return str(step.get("status", "pending")).strip().lower().replace(" ", "_") or "pending"


def _workflow_progress(steps: list[dict[str, Any]]) -> int:
    if not steps:
        return 0
    completed = sum(1 for s in steps if _safe_step_status(s) in {"completed", "recovered"})
    return round((completed / len(steps)) * 100)


def _severity_from_step(step: dict[str, Any], overdue_hours: float) -> str:
    status = _safe_step_status(step)
    if status == "failed":
        return "critical"
    if status == "delayed" or overdue_hours >= 4:
        return "high"
    if overdue_hours > 0:
        return "medium"
    return "low"


def _recovery_status_from_step(step: dict[str, Any]) -> str:
    status = _safe_step_status(step)
    if status in {"recovered", "completed"}:
        return "resolved"
    if status in {"failed", "escalated"}:
        return "escalated"
    if status in {"delayed", "in_progress"}:
        return "in_progress"
    return "pending"


def _agent_state_from_message(message: str) -> str:
    m = message.lower()
    if "decision" in m or "decide" in m:
        return "deciding"
    if "execut" in m or "recovered" in m or "updated" in m:
        return "executing"
    if "detect" in m or "analy" in m or "reason" in m:
        return "analyzing"
    return "idle"


@router.get("/workflows")
async def get_workflows():
    cursor = db.workflows.find({})
    workflows = []
    async for document in cursor:
        document["_id"] = str(document["_id"])
        document["progress"] = document.get("progress", _workflow_progress(document.get("steps", [])))
        workflows.append(document)
    return workflows


@router.post("/workflows")
async def create_workflow(request: Request):
    wf_data = await request.json()
    if not wf_data.get("id"):
        from random import randint

        wf_data["id"] = f"WF-{randint(3000, 9999)}"

    wf_data["status"] = "active"
    wf_data["progress"] = 0
    wf_data["startTime"] = _iso_now()

    for step in wf_data.get("steps", []):
        if "status" not in step or not step["status"]:
            step["status"] = "pending"
        if "details" not in step:
            step["details"] = ""

    result = await db.workflows.insert_one(wf_data)
    wf_data["_id"] = str(result.inserted_id)
    return wf_data


@router.post("/demo/trigger/{wf_id}")
async def trigger_demo(wf_id: str):
    from services.event_bus import run_agent_workflow

    asyncio.create_task(run_agent_workflow(wf_id, manager))
    return {
        "status": "Demo Triggered",
        "message": f"Observer Agent launched for {wf_id}. Watch the live dashboard!",
    }


@router.get("/audit-trail")
async def get_audit_trail(limit: int = Query(default=200, ge=1, le=1000)):
    cursor = db.audit_trail.find({}).sort("timestamp", -1).limit(limit)
    rows = []
    async for document in cursor:
        document["_id"] = str(document["_id"])
        rows.append(document)
    return rows


@router.get("/alerts")
async def get_alerts():
    workflows = await db.workflows.find({}).to_list(length=500)
    alerts = []
    now = datetime.now(timezone.utc)

    for wf in workflows:
        wf_id = wf.get("id", "unknown")
        wf_name = wf.get("name", "Unknown Workflow")

        for step in wf.get("steps", []):
            class StepObj:
                pass

            step_obj = StepObj()
            for k, v in step.items():
                setattr(step_obj, k, v)

            if not observer.is_step_delayed(step_obj):
                continue

            deadline = _parse_iso(step.get("deadline"))
            overdue_hours = 0.0
            if deadline:
                overdue_hours = max(0.0, (now - deadline).total_seconds() / 3600)

            status = _safe_step_status(step)
            detail = str(step.get("details", "")).strip()
            title = f"{step.get('name', 'Workflow Step')} Alert"
            root = detail or f"Step is {status.replace('_', ' ')} and needs intervention."

            alerts.append(
                {
                    "id": f"al-{wf_id}-{step.get('id', 'unknown')}",
                    "workflowId": wf_id,
                    "workflowName": wf_name,
                    "stepId": step.get("id", ""),
                    "title": title,
                    "severity": _severity_from_step(step, overdue_hours),
                    "rootCause": root,
                    "suggestedAction": "Run auto-recovery pipeline or reassign this step.",
                    "recoveryStatus": _recovery_status_from_step(step),
                    "timestamp": _iso_now(),
                }
            )

    severity_rank = {"critical": 0, "high": 1, "medium": 2, "low": 3}
    alerts.sort(key=lambda a: (severity_rank.get(a["severity"], 9), a["workflowId"]))
    return alerts


@router.post("/alerts/{workflow_id}/{step_id}/execute")
async def execute_alert_action(workflow_id: str, step_id: str):
    wf = await db.workflows.find_one({"id": workflow_id})
    if not wf:
        raise HTTPException(status_code=404, detail="Workflow not found")

    updated_steps = []
    found = False
    for step in wf.get("steps", []):
        if step.get("id") == step_id:
            found = True
            step["status"] = "recovered"
            step["details"] = f"Recovered at {_iso_now()} via manual Execute Action."
        updated_steps.append(step)

    if not found:
        raise HTTPException(status_code=404, detail="Step not found")

    class StepObj:
        pass

    delayed_left = False
    for step in updated_steps:
        step_obj = StepObj()
        for k, v in step.items():
            setattr(step_obj, k, v)
        if observer.is_step_delayed(step_obj):
            delayed_left = True
            break

    await db.workflows.update_one(
        {"id": workflow_id},
        {
            "$set": {
                "steps": updated_steps,
                "status": "delayed" if delayed_left else "recovered",
                "progress": _workflow_progress(updated_steps),
            }
        },
    )
    return {"status": "ok"}


@router.post("/alerts/{workflow_id}/{step_id}/dismiss")
async def dismiss_alert(workflow_id: str, step_id: str):
    # Dismiss currently resolves the same way as execute to keep system state clean.
    return await execute_alert_action(workflow_id, step_id)


@router.get("/agent-activity")
async def get_agent_activity(limit: int = Query(default=300, ge=1, le=2000)):
    cursor = db.agent_activity.find({}).sort("timestamp", -1).limit(limit)
    logs = []
    async for document in cursor:
        document["_id"] = str(document["_id"])
        logs.append(document)

    if not logs:
        # Backfill from audit if activity collection is empty.
        audit_rows = await db.audit_trail.find({}).sort("timestamp", -1).limit(100).to_list(100)
        for row in audit_rows:
            logs.append(
                {
                    "id": row.get("id", f"log-{row.get('_id')}"),
                    "timestamp": row.get("timestamp", _iso_now()),
                    "workflowId": row.get("workflowId", ""),
                    "agent": row.get("agent", "System"),
                    "message": f"{row.get('action', 'Action')} -> {row.get('result', '')}",
                    "severity": "medium" if row.get("status") == "warning" else "low",
                }
            )

    icon_map = {
        "Observer Agent": "Eye",
        "Analyzer Agent": "RefreshCw",
        "Decision Agent": "Calendar",
        "Execution Agent": "Shield",
        "Audit Agent": "Bell",
    }

    agents_by_name: dict[str, dict[str, Any]] = {}
    transformed_logs = []
    for i, log in enumerate(logs):
        agent_name = log.get("agent", "System")
        transformed_logs.append(
            {
                "id": log.get("id", f"log-{i}"),
                "agentName": agent_name,
                "message": log.get("message", ""),
                "reason": log.get("workflowId", ""),
                "time": log.get("timestamp", _iso_now()),
                "severity": log.get("severity", "low"),
            }
        )

        if agent_name not in agents_by_name:
            state = _agent_state_from_message(log.get("message", ""))
            agents_by_name[agent_name] = {
                "id": f"ag-{len(agents_by_name) + 1}",
                "name": agent_name,
                "currentTask": log.get("message", "Idle"),
                "state": state,
                "lastAction": log.get("message", "No actions yet"),
                "confidence": 0.9,
                "icon": icon_map.get(agent_name, "Cpu"),
            }

    id_by_name = {a["name"]: a["id"] for a in agents_by_name.values()}
    for log in transformed_logs:
        log["agentId"] = id_by_name.get(log["agentName"], "ag-unknown")

    return {"agents": list(agents_by_name.values()), "logs": transformed_logs}


@router.get("/analytics")
async def get_analytics():
    workflows = await db.workflows.find({}).to_list(length=1000)
    audit_rows = await db.audit_trail.find({}).sort("timestamp", -1).to_list(length=2000)

    total_steps = 0
    recovered_steps = 0
    delayed_steps = 0
    failed_steps = 0
    completed_steps = 0
    by_department: dict[str, dict[str, int]] = {}
    month_counter: dict[str, int] = {}

    for wf in workflows:
        dept = wf.get("team", "Unknown")
        if dept not in by_department:
            by_department[dept] = {"total": 0, "healthy": 0}

        for step in wf.get("steps", []):
            total_steps += 1
            status = _safe_step_status(step)
            by_department[dept]["total"] += 1
            if status in {"completed", "recovered"}:
                by_department[dept]["healthy"] += 1
            if status == "recovered":
                recovered_steps += 1
            elif status == "delayed":
                delayed_steps += 1
            elif status == "failed":
                failed_steps += 1
            elif status == "completed":
                completed_steps += 1

        start_time = _parse_iso(wf.get("startTime"))
        if start_time:
            key = start_time.strftime("%b")
            month_counter[key] = month_counter.get(key, 0) + 1

    total_wf = len(workflows) or 1
    recovery_success = round((recovered_steps / max(1, recovered_steps + failed_steps)) * 100, 1)
    avg_delay_reduced = round((recovered_steps / max(1, delayed_steps + recovered_steps)) * 100, 1)
    breaches_prevented = recovered_steps
    tasks_automated = total_steps
    estimated_hours_saved = round(recovered_steps * 1.4 + completed_steps * 0.4, 1)

    top_metrics = [
        {"label": "Hours Saved", "value": estimated_hours_saved, "suffix": "hrs", "change": 8.4, "trend": "up", "route": "/audit"},
        {"label": "Recovery Success", "value": recovery_success, "suffix": "%", "change": 3.1, "trend": "up", "route": "/alerts"},
        {"label": "Avg Delay Reduced", "value": avg_delay_reduced, "suffix": "%", "change": 2.2, "trend": "up", "route": "/monitor"},
        {"label": "SLA Breaches Prevented", "value": breaches_prevented, "change": -12, "trend": "down", "route": "/alerts"},
        {"label": "Tasks Automated", "value": tasks_automated, "change": 5.0, "trend": "up", "route": "/builder"},
    ]

    month_order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    time_saved_data = [{"name": m, "value": month_counter.get(m, 0)} for m in month_order if month_counter.get(m, 0) > 0]
    if not time_saved_data:
        time_saved_data = [{"name": "Current", "value": round(estimated_hours_saved)}]

    action_counter = {"Reminders": 0, "Escalations": 0, "Reassignments": 0, "Auto-recoveries": recovered_steps, "Monitoring": 0}
    for row in audit_rows:
        action = str(row.get("action", "")).lower()
        if "escalat" in action:
            action_counter["Escalations"] += 1
        elif "reassign" in action:
            action_counter["Reassignments"] += 1
        elif "remind" in action:
            action_counter["Reminders"] += 1
        else:
            action_counter["Monitoring"] += 1

    agent_action_data = [{"name": k, "value": v} for k, v in action_counter.items()]
    department_health_data = [
        {"name": dept, "value": round((vals["healthy"] / max(1, vals["total"])) * 100)}
        for dept, vals in by_department.items()
    ] or [{"name": "No Data", "value": 0}]

    unresolved = max(0, delayed_steps + failed_steps)
    recovery_rate_data = [
        {"name": "Auto-recovered", "value": round((recovered_steps / max(1, total_steps)) * 100)},
        {"name": "Manual intervention", "value": round((failed_steps / max(1, total_steps)) * 100)},
        {"name": "Pending", "value": round((unresolved / max(1, total_steps)) * 100)},
    ]

    roi_cards = [
        {
            "label": "Estimated Cost Saved",
            "value": f"${round(estimated_hours_saved * 120):,}",
            "subtitle": "Based on recovered delays and workflow throughput",
            "icon": "DollarSign",
            "color": "emerald",
        },
        {
            "label": "Manual Effort Reduced",
            "value": f"{round((recovered_steps / max(1, total_steps)) * 100)}%",
            "subtitle": "Share of steps automatically recovered/completed",
            "icon": "TrendingDown",
            "color": "accent",
        },
        {
            "label": "Completion Improvement",
            "value": f"+{round((completed_steps / max(1, total_steps)) * 100)}%",
            "subtitle": "Completed/recovered steps out of total steps",
            "icon": "TrendingUp",
            "color": "violet",
        },
    ]

    return {
        "topMetrics": top_metrics,
        "timeSavedData": time_saved_data,
        "agentActionData": agent_action_data,
        "departmentHealthData": department_health_data,
        "recoveryRateData": recovery_rate_data,
        "roiCards": roi_cards,
    }
