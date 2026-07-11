from fastapi import APIRouter, Depends
from app.api.dependencies import (
    get_incident_service, 
    get_faculty_service, 
    get_room_service, 
    get_recovery_plan_service
)
from app.api.responses import StandardResponse
from app.schemas.dashboard import DashboardResponse

from app.services.incident_service import IncidentService
from app.services.faculty_service import FacultyService
from app.services.room_service import RoomService
from app.services.recovery_plan_service import RecoveryPlanService

router = APIRouter()

@router.get("/", response_model=StandardResponse[DashboardResponse])
def get_dashboard(
    incident_service: IncidentService = Depends(get_incident_service),
    faculty_service: FacultyService = Depends(get_faculty_service),
    room_service: RoomService = Depends(get_room_service),
    plan_service: RecoveryPlanService = Depends(get_recovery_plan_service)
):
    active_incidents = incident_service.get_active_incidents()
    available_faculty = faculty_service.get_available_faculty()
    available_rooms = room_service.get_available_rooms()
    # In a real app we might only get active plans, but for MVP we get all plans
    all_plans = plan_service.repo.get_all() 
    
    stats = {
        "active_incident_count": len(active_incidents),
        "available_faculty_count": len(available_faculty),
        "available_room_count": len(available_rooms)
    }

    try:
        from app.services.gemini_service import GeminiService
        gemini = GeminiService()
        insights = gemini.generate_dashboard_insights(stats)
        stats["ai_insights"] = insights
    except Exception:
        stats["ai_insights"] = ["AI insights are currently unavailable."]

    data = {
        "active_incidents": active_incidents,
        "available_faculty": available_faculty,
        "available_rooms": available_rooms,
        "recovery_plans": all_plans,
        "statistics": stats
    }
    
    return StandardResponse(data=data)
