from .base_agent import BaseAgent
from database.models import AuditEntry
from database.db import db
from datetime import datetime

class AuditAgent(BaseAgent):
    def __init__(self):
        super().__init__("Audit Agent")

    async def execute(self, log_data: dict) -> AuditEntry:
        print(f"[{self.name}] Appending to Audit Trail: {log_data.get('action')}")
        
        entry = AuditEntry(
            timestamp=datetime.utcnow().isoformat() + "Z",
            workflowId=log_data.get("workflowId", "unknown"),
            workflowName=log_data.get("workflowName", "unknown"),
            agent=log_data.get("agent", "System"),
            action=log_data.get("action", "Unknown Action"),
            reason=log_data.get("reason", ""),
            result=log_data.get("result", "Logged"),
            confidence=float(log_data.get("confidence", 1.0)),
            status=log_data.get("status", "success")
        )

        entry_doc = entry.model_dump()
        entry_doc["id"] = f"au-{int(datetime.utcnow().timestamp() * 1000)}"
        await db.audit_trail.insert_one(entry_doc)
        return entry
