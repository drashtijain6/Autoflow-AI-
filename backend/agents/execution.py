from .base_agent import BaseAgent
from datetime import datetime, timezone

class ExecutionAgent(BaseAgent):
    def __init__(self):
        super().__init__("Execution Agent")

    async def execute(self, decision: dict, step):
        print(f"[{self.name}] Executing decision {decision.get('action')} on step {step.name}")

        action = str(decision.get("action", "escalate")).strip().lower()
        timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

        if action == "reassign":
            step.assignee = "Backup Manager"
            step.status = "completed"
            step.timeTaken = getattr(step, "timeTaken", "") or "Auto"
            step.details = f"Auto-recovered and completed at {timestamp}: reassigned to Backup Manager."
        elif action in {"escalate", "remind", "alert"}:
            step.status = "completed"
            step.timeTaken = getattr(step, "timeTaken", "") or "Auto"
            step.details = f"Auto-recovered and completed at {timestamp}: action '{action}' completed."
        else:
            step.status = "completed"
            step.timeTaken = getattr(step, "timeTaken", "") or "Auto"
            step.details = f"Auto-recovered and completed at {timestamp}: fallback action '{action}' applied."

        return True
