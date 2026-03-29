from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Step(BaseModel):
    id: str
    name: str
    type: str
    assignee: str
    status: str
    deadline: str
    timeTaken: Optional[str] = None
    details: Optional[str] = None

class Workflow(BaseModel):
    id: str
    name: str
    status: str
    owner: str
    team: str
    startTime: str
    slaDeadline: str
    progress: int
    steps: List[Step]

class AuditEntry(BaseModel):
    timestamp: str
    workflowId: str
    workflowName: str
    agent: str
    action: str
    reason: str
    result: str
    confidence: float
    status: str
