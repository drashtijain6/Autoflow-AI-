import asyncio
import json
from datetime import datetime, timezone

from agents.analyzer import AnalyzerAgent
from agents.audit import AuditAgent
from agents.decision import DecisionAgent
from agents.execution import ExecutionAgent
from agents.observer import ObserverAgent
from database.db import db

observer = ObserverAgent()
analyzer = AnalyzerAgent()
decision = DecisionAgent()
execution = ExecutionAgent()
audit = AuditAgent()


async def _log_activity(workflow_id: str, agent: str, message: str, severity: str = "low"):
    now = datetime.now(timezone.utc)
    await db.agent_activity.insert_one(
        {
            "id": f"log-{int(now.timestamp() * 1000)}",
            "timestamp": now.isoformat().replace("+00:00", "Z"),
            "workflowId": workflow_id,
            "agent": agent,
            "message": message,
            "severity": severity,
        }
    )


async def _run_inner(workflow_id: str, websocket_manager):
    try:
        print(f"\n=== Starting Event Bus for Workflow {workflow_id} ===")

        # 1. Fetch current workflow
        wf_doc = await db.workflows.find_one({"id": workflow_id.strip()})
        if not wf_doc:
            print("[EventBus] Workflow not found")
            return

        # Create mock structure for our agents
        class MockWF:
            pass

        class MockStep:
            pass

        wf = MockWF()
        wf.id = wf_doc.get("id", workflow_id)
        wf.name = wf_doc.get("name", "Unknown Workflow")
        wf.steps = []

        for s_data in wf_doc.get("steps", []):
            s = MockStep()
            for k, v in s_data.items():
                setattr(s, k, v)
            wf.steps.append(s)

        print(f"[EventBus] Loaded workflow '{wf.name}' with {len(wf.steps)} step(s)")

        # 2. Observer
        print("\n[EventBus] Running Observer Agent...")
        delay_detected, failed_steps = await observer.execute(wf)
        print(
            f"[EventBus] Observer result: delay_detected={delay_detected}, "
            f"failed_steps={len(failed_steps)}"
        )

        # Fallback: use same delayed-step logic as Observer for consistency
        if not failed_steps and wf.steps:
            print("[EventBus] No delays detected by Observer, using fallback...")
            failed_steps = [s for s in wf.steps if observer.is_step_delayed(s)]
            print(f"[EventBus] Fallback found {len(failed_steps)} step(s) to process")

        if not failed_steps:
            print("[EventBus] No delayed steps found. Pipeline aborted.")
            system_message = "No SLA breaches detected. All workflow steps are on schedule."
            await websocket_manager.broadcast(
                json.dumps(
                    {
                        "type": "AGENT_ACTIVITY",
                        "agent": "System",
                        "message": system_message,
                        "workflowId": wf.id,
                    }
                )
            )
            await _log_activity(wf.id, "System", system_message, "low")
            return

        for index, target_step in enumerate(failed_steps, start=1):
            print(
                f"\n[EventBus] Target step {index}/{len(failed_steps)}: "
                f"{getattr(target_step, 'name', 'Unknown')} "
                f"(status: {getattr(target_step, 'status', 'unknown')})"
            )

            # Broadcast delay
            await websocket_manager.broadcast(
                json.dumps(
                    {
                        "type": "AGENT_ACTIVITY",
                        "agent": "Observer Agent",
                        "message": f"Detected SLA Breach on step: '{getattr(target_step, 'name', 'Unknown')}'",
                        "workflowId": wf.id,
                    }
                )
            )
            await _log_activity(
                wf.id,
                "Observer Agent",
                f"Detected SLA Breach on step: '{getattr(target_step, 'name', 'Unknown')}'",
                "high",
            )
            await asyncio.sleep(1.0)

            # 3. Analyzer
            print("\n[EventBus] Running Analyzer Agent...")
            reason = await analyzer.execute(target_step)
            print(f"[EventBus] Analyzer result: {reason}")
            await websocket_manager.broadcast(
                json.dumps(
                    {
                        "type": "AGENT_ACTIVITY",
                        "agent": "Analyzer Agent",
                        "message": f"Identified Reason: {reason}",
                        "workflowId": wf.id,
                    }
                )
            )
            await _log_activity(wf.id, "Analyzer Agent", f"Identified Reason: {reason}", "medium")
            await asyncio.sleep(1.0)

            # 4. Decision
            print("\n[EventBus] Running Decision Agent...")
            action_plan = await decision.execute(reason)
            action_name = action_plan.get("action", "unknown").upper()
            details = action_plan.get("details", "")
            print(f"[EventBus] Decision result: action={action_name}, details={details}")

            await websocket_manager.broadcast(
                json.dumps(
                    {
                        "type": "AGENT_ACTIVITY",
                        "agent": "Decision Agent",
                        "message": f"Decision: {action_name} -> {details}",
                        "workflowId": wf.id,
                    }
                )
            )
            await _log_activity(
                wf.id,
                "Decision Agent",
                f"Decision: {action_name} -> {details}",
                "medium",
            )
            await asyncio.sleep(0.8)

            # 5. Execution
            print("\n[EventBus] Running Execution Agent...")
            await execution.execute(action_plan, target_step)
            await _log_activity(
                wf.id,
                "Execution Agent",
                f"Executed {action_name} on step '{getattr(target_step, 'name', 'Unknown')}'",
                "low",
            )

            # Broadcast UI update per step so monitor refreshes immediately
            await websocket_manager.broadcast(
                json.dumps(
                    {
                        "type": "WORKFLOW_UPDATED",
                        "workflow_id": wf.id,
                        "step_id": getattr(target_step, "id", ""),
                        "new_status": getattr(target_step, "status", "pending"),
                        "new_assignee": getattr(target_step, "assignee", ""),
                    }
                )
            )

            # 6. Audit per recovered step
            print("\n[EventBus] Running Audit Agent...")
            await audit.execute(
                {
                    "action": f"Auto-recovery executed: {action_name}",
                    "reason": reason,
                    "workflowId": wf.id,
                    "workflowName": getattr(wf, "name", "Workflow"),
                    "agent": "Decision Agent",
                    "confidence": action_plan.get("confidence", 0.95),
                    "status": "success",
                }
            )
            print("[EventBus] Audit logged.")

        # Update DB with changes
        new_steps = []
        for s in wf.steps:
            new_steps.append(
                {
                    "id": getattr(s, "id", ""),
                    "name": getattr(s, "name", ""),
                    "type": getattr(s, "type", ""),
                    "assignee": getattr(s, "assignee", ""),
                    "status": getattr(s, "status", "pending"),
                    "deadline": getattr(s, "deadline", ""),
                    "timeTaken": getattr(s, "timeTaken", ""),
                    "details": getattr(s, "details", ""),
                }
            )

        remaining_delayed = [s for s in wf.steps if observer.is_step_delayed(s)]
        normalized_statuses = {
            str(getattr(s, "status", "pending")).strip().lower().replace(" ", "_")
            for s in wf.steps
        }
        all_done = normalized_statuses.issubset({"completed", "recovered"})

        if remaining_delayed:
            workflow_status = "delayed"
        elif all_done and wf.steps:
            workflow_status = "completed"
        elif "recovered" in normalized_statuses:
            workflow_status = "recovered"
        else:
            workflow_status = "active"

        await db.workflows.update_one(
            {"id": wf.id},
            {"$set": {"steps": new_steps, "status": workflow_status}},
        )
        print(f"[EventBus] Updated DB successfully for {wf.id}")

        # Broadcast workflow-level status refresh
        await websocket_manager.broadcast(
            json.dumps(
                {
                    "type": "WORKFLOW_UPDATED",
                    "workflow_id": wf.id,
                    "new_workflow_status": workflow_status,
                }
            )
        )
        print("\n[EventBus] Pipeline completed successfully\n")

    except Exception as e:
        import traceback

        print(f"\n[EventBus] Pipeline error: {str(e)}")
        traceback.print_exc()
        await _log_activity(workflow_id, "System", f"Pipeline Error: {str(e)}", "critical")
        await websocket_manager.broadcast(
            json.dumps(
                {
                    "type": "AGENT_ACTIVITY",
                    "agent": "System",
                    "message": f"Pipeline Error: {str(e)}",
                    "workflowId": workflow_id,
                }
            )
        )


async def run_agent_workflow(workflow_id: str, websocket_manager):
    """Public entry point for triggering the agent workflow."""
    try:
        await _run_inner(workflow_id, websocket_manager)
    except Exception as e:
        import traceback

        traceback.print_exc()
        print(f"EVENT BUS ABORTED DUE TO ERROR: {str(e)}")
