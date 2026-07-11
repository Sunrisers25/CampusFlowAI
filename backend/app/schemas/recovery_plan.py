from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class RecoveryPlanBase(BaseModel):
    incident_id: str
    plan_name: Optional[str] = None
    replacement_faculty: Optional[str] = None
    replacement_room: Optional[str] = None
    score: Optional[int] = None
    reasoning: Optional[str] = None

class RecoveryPlanCreate(RecoveryPlanBase):
    pass

class RecoveryPlanResponse(RecoveryPlanBase):
    plan_id: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
