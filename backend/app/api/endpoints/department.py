from fastapi import APIRouter, Depends
from typing import List
from app.api.dependencies import get_department_service
from app.api.responses import StandardResponse
from app.schemas.department import DepartmentResponse
from app.services.department_service import DepartmentService

router = APIRouter()

@router.get("/", response_model=StandardResponse[List[DepartmentResponse]])
def get_departments(service: DepartmentService = Depends(get_department_service)):
    departments = service.get_all_departments()
    return StandardResponse(data=departments)
