from fastapi import APIRouter, Depends
from typing import List
from app.api.dependencies import get_subject_service
from app.api.responses import StandardResponse
from app.schemas.subject import SubjectResponse
from app.services.subject_service import SubjectService

router = APIRouter()

@router.get("/", response_model=StandardResponse[List[SubjectResponse]])
def get_subjects(service: SubjectService = Depends(get_subject_service)):
    subjects = service.get_all_subjects()
    return StandardResponse(data=subjects)
