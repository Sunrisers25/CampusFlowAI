from fastapi import APIRouter
from app.api.responses import StandardResponse

router = APIRouter()

@router.get("/", response_model=StandardResponse[dict])
def health_check():
    return StandardResponse(data={"status": "healthy", "service": "CampusFlow AI Backend API"})
