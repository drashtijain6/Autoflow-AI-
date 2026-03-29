import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URI)
db = client.autoflow_db

workflows_data = [
    {
        "id": "WF-2847",
        "name": "Enterprise Onboarding — Acme Corp",
        "status": "active",
        "owner": "Sarah Chen",
        "team": "Operations",
        "startTime": "2026-03-28T06:30:00Z",
        "slaDeadline": "2026-03-28T18:00:00Z",
        "progress": 65,
        "steps": [
            {"id": "s1", "name": "Document Collection", "type": "upload", "assignee": "Alex Rivera", "status": "completed", "timeTaken": "45m", "deadline": "2026-03-28T08:00:00Z"},
            {"id": "s2", "name": "KYC Verification", "type": "review", "assignee": "ML Validator", "status": "completed", "timeTaken": "12m", "deadline": "2026-03-28T09:00:00Z"},
            {"id": "s3", "name": "Compliance Approval", "type": "approval", "assignee": "David Park", "status": "in_progress", "deadline": "2026-03-28T12:00:00Z"},
            {"id": "s4", "name": "System Configuration", "type": "setup", "assignee": "AutoConfig Agent", "status": "pending", "deadline": "2026-03-28T14:00:00Z"},
            {"id": "s5", "name": "Final Review & Activation", "type": "approval", "assignee": "Sarah Chen", "status": "pending", "deadline": "2026-03-28T17:00:00Z"}
        ]
    },
    {
        "id": "WF-2846",
        "name": "Quarterly Audit — Finance Dept",
        "status": "delayed",
        "owner": "Michael Torres",
        "team": "Finance",
        "startTime": "2026-03-27T09:00:00Z",
        "slaDeadline": "2026-03-28T17:00:00Z",
        "progress": 40,
        "steps": [
            {"id": "s1", "name": "Data Extraction", "type": "task", "assignee": "DataBot", "status": "completed", "timeTaken": "2h", "deadline": "2026-03-27T12:00:00Z"},
            {"id": "s2", "name": "Anomaly Detection", "type": "review", "assignee": "AuditSense AI", "status": "completed", "timeTaken": "1h 30m", "deadline": "2026-03-27T15:00:00Z"},
            {"id": "s3", "name": "Manager Review", "type": "approval", "assignee": "Lisa Wang", "status": "delayed", "deadline": "2026-03-27T18:00:00Z", "details": "Awaiting manager sign-off — 4h overdue"},
            {"id": "s4", "name": "Report Generation", "type": "task", "assignee": "ReportGen", "status": "pending", "deadline": "2026-03-28T12:00:00Z"}
        ]
    }
]

async def seed():
    print("Clearing workflows collection...")
    await db.workflows.delete_many({})
    print("Inserting seed data...")
    result = await db.workflows.insert_many(workflows_data)
    print(f"Successfully seeded {len(result.inserted_ids)} workflows!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed())
