from pydantic import BaseModel
from typing import List
from app.schemas.incident import IncidentResponse
from app.schemas.faculty import FacultyResponse
from app.schemas.room import RoomResponse
from app.schemas.recovery_plan import RecoveryPlanResponse

class DashboardResponse(BaseModel):
    active_incidents: List[IncidentResponse]
    available_faculty: List[FacultyResponse]
    available_rooms: List[RoomResponse]
    recovery_plans: List[RecoveryPlanResponse]
    statistics: dict
