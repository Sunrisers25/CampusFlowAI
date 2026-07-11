from fastapi import APIRouter, Depends, BackgroundTasks
from typing import List
from app.api.dependencies import get_incident_service, get_coordinator
from app.api.responses import StandardResponse
from app.schemas.incident import IncidentCreate, IncidentUpdateStatus, IncidentResponse
from app.services.incident_service import IncidentService
from app.agent_engine.coordinator import Coordinator

router = APIRouter()

@router.post("/", response_model=StandardResponse[IncidentResponse])
def create_incident(
    incident: IncidentCreate,
    background_tasks: BackgroundTasks,
    service: IncidentService = Depends(get_incident_service),
    coordinator: Coordinator = Depends(get_coordinator)
):
    new_inc = service.create_incident(incident.model_dump())
    
    # Trigger the workflow in the background
    background_tasks.add_task(coordinator.handle_incident, str(new_inc.incident_id))
    
    return StandardResponse(data=new_inc)

@router.get("/active", response_model=StandardResponse[List[IncidentResponse]])
def get_active_incidents(service: IncidentService = Depends(get_incident_service)):
    incidents = service.get_active_incidents()
    return StandardResponse(data=incidents)

@router.patch("/{incident_id}/status", response_model=StandardResponse[IncidentResponse])
def update_status(
    incident_id: str, 
    status_update: IncidentUpdateStatus, 
    service: IncidentService = Depends(get_incident_service)
):
    updated = service.update_status(incident_id, status_update.status)
    return StandardResponse(data=updated)
