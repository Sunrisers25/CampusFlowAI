from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class IncidentBase(BaseModel):
    incident_type: str
    reported_by: Optional[str] = None
    faculty_id: Optional[str] = None
    room_id: Optional[str] = None
    description: Optional[str] = None
    priority: str = "Normal"

class IncidentCreate(IncidentBase):
    pass

class IncidentUpdateStatus(BaseModel):
    status: str

class IncidentResponse(IncidentBase):
    incident_id: str
    status: str
    created_at: datetime
    resolved_at: Optional[datetime] = None

    class Config:
        from_attributes = True
