from fastapi import APIRouter, Depends
from typing import List
from app.api.dependencies import get_faculty_service
from app.api.responses import StandardResponse
from app.schemas.faculty import FacultyResponse
from app.schemas.timetable import TimetableResponse
from app.services.faculty_service import FacultyService

router = APIRouter()

@router.get("/available", response_model=StandardResponse[List[FacultyResponse]])
def get_available_faculty(service: FacultyService = Depends(get_faculty_service)):
    faculty = service.get_available_faculty()
    return StandardResponse(data=faculty)

@router.get("/{faculty_id}/schedule", response_model=StandardResponse[List[TimetableResponse]])
def get_faculty_schedule(faculty_id: str, service: FacultyService = Depends(get_faculty_service)):
    schedule = service.get_faculty_schedule(faculty_id)
    return StandardResponse(data=schedule)

@router.get("/eligible-replacements", response_model=StandardResponse[List[FacultyResponse]])
def get_eligible_replacements(
    department_id: str, 
    exclude_faculty_id: str, 
    service: FacultyService = Depends(get_faculty_service)
):
    replacements = service.get_eligible_replacements(department_id, exclude_faculty_id)
    return StandardResponse(data=replacements)
