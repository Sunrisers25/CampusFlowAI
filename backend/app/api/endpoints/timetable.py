from fastapi import APIRouter, Depends
from typing import List
from app.api.dependencies import get_timetable_service
from app.api.responses import StandardResponse
from app.schemas.timetable import TimetableResponse, TimetableUpdate
from app.services.timetable_service import TimetableService

router = APIRouter()

@router.get("/day/{day}", response_model=StandardResponse[List[TimetableResponse]])
def get_day_schedule(day: str, service: TimetableService = Depends(get_timetable_service)):
    schedule = service.get_day_schedule(day)
    return StandardResponse(data=schedule)

@router.get("/conflicts", response_model=StandardResponse[List[TimetableResponse]])
def get_conflicts(
    faculty_id: str, 
    room_id: str, 
    day: str, 
    start_time: str, 
    service: TimetableService = Depends(get_timetable_service)
):
    conflicts = service.get_conflicts(faculty_id, room_id, day, start_time)
    return StandardResponse(data=conflicts)

@router.put("/{timetable_id}", response_model=StandardResponse[TimetableResponse])
def update_schedule(
    timetable_id: str, 
    update_data: TimetableUpdate, 
    service: TimetableService = Depends(get_timetable_service)
):
    updated = service.update_schedule(timetable_id, update_data.model_dump(exclude_unset=True))
    return StandardResponse(data=updated)
