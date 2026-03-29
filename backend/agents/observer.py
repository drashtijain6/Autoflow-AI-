from datetime import datetime, timezone

from .base_agent import BaseAgent


class ObserverAgent(BaseAgent):
    NON_TERMINAL_STATUSES = {
        "pending",
        "in_progress",
        "delayed",
        "active",
        "queued",
        "not_started",
        "todo",
        "waiting",
        "on_hold",
        "blocked",
        "escalated",
        "reminded",
    }

    def __init__(self):
        super().__init__("Observer Agent")

    def _normalize_status(self, status):
        if status is None:
            return "pending"
        normalized = str(status).strip().lower().replace(" ", "_")
        return normalized or "pending"

    def _parse_deadline(self, deadline):
        if not deadline:
            return None
        if isinstance(deadline, datetime):
            if deadline.tzinfo is None:
                return deadline.replace(tzinfo=timezone.utc)
            return deadline.astimezone(timezone.utc)

        value = str(deadline).strip()
        if not value:
            return None

        try:
            if len(value) == 5 and ":" in value:
                hh, mm = value.split(":")
                now = datetime.now(timezone.utc)
                return now.replace(hour=int(hh), minute=int(mm), second=0, microsecond=0)

            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
            if parsed.tzinfo is None:
                return parsed.replace(tzinfo=timezone.utc)
            return parsed.astimezone(timezone.utc)
        except Exception:
            return None

    def is_step_delayed(self, step):
        status = self._normalize_status(getattr(step, "status", "pending"))
        deadline_dt = self._parse_deadline(getattr(step, "deadline", None))
        is_overdue = deadline_dt is not None and deadline_dt < datetime.now(timezone.utc)

        # A step is delayed if explicitly marked delayed/failed,
        # or if it is non-terminal and already past its deadline.
        return status in {"delayed", "failed"} or (
            status in self.NON_TERMINAL_STATUSES and is_overdue
        )

    async def execute(self, workflow):
        """Scan workflow steps for missed deadlines or delays."""
        print(f"[{self.name}] Analyzing delays for workflow {workflow.id}...")
        delay_detected = False
        failed_steps = []

        try:
            for step in workflow.steps:
                status = self._normalize_status(getattr(step, "status", "pending"))
                if self.is_step_delayed(step):
                    print(
                        f"  -> Found delayed step [{status}]: "
                        f"{getattr(step, 'name', 'Unknown')}"
                    )
                    failed_steps.append(step)
                    delay_detected = True

            if delay_detected:
                print(f"[{self.name}] Detected {len(failed_steps)} delayed step(s)")
            else:
                print(f"[{self.name}] No delays detected")

        except Exception as e:
            print(f"[{self.name}] ERROR during detection: {str(e)}")
            import traceback

            traceback.print_exc()

        return delay_detected, failed_steps
