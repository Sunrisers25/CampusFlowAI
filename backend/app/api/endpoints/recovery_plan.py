from fastapi import APIRouter, Depends
from typing import List, Optional
from app.api.dependencies import get_recovery_plan_service
from app.api.responses import StandardResponse
from app.schemas.recovery_plan import RecoveryPlanCreate, RecoveryPlanResponse
from app.services.recovery_plan_service import RecoveryPlanService

router = APIRouter()

@router.post("/", response_model=StandardResponse[RecoveryPlanResponse])
def create_plan(
    plan: RecoveryPlanCreate, 
    service: RecoveryPlanService = Depends(get_recovery_plan_service)
):
    new_plan = service.create_plan(plan.model_dump())
    return StandardResponse(data=new_plan)

@router.get("/incident/{incident_id}/best", response_model=StandardResponse[Optional[RecoveryPlanResponse]])
def get_best_plan(
    incident_id: str, 
    service: RecoveryPlanService = Depends(get_recovery_plan_service)
):
    best = service.get_best_plan(incident_id)
    return StandardResponse(data=best)

@router.post("/{plan_id}/approve", response_model=StandardResponse[RecoveryPlanResponse])
def approve_plan(
    plan_id: str, 
    service: RecoveryPlanService = Depends(get_recovery_plan_service)
):
    approved = service.approve_plan(plan_id)
    return StandardResponse(data=approved)

@router.post("/{plan_id}/reject", response_model=StandardResponse[RecoveryPlanResponse])
def reject_plan(
    plan_id: str, 
    service: RecoveryPlanService = Depends(get_recovery_plan_service)
):
    rejected = service.reject_plan(plan_id)
    return StandardResponse(data=rejected)
