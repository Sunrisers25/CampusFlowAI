from fastapi import APIRouter, Depends
from typing import List
from app.api.dependencies import get_room_service
from app.api.responses import StandardResponse
from app.schemas.room import RoomResponse
from app.services.room_service import RoomService

router = APIRouter()

@router.get("/available", response_model=StandardResponse[List[RoomResponse]])
def get_available_rooms(service: RoomService = Depends(get_room_service)):
    rooms = service.get_available_rooms()
    return StandardResponse(data=rooms)

@router.get("/by-capacity", response_model=StandardResponse[List[RoomResponse]])
def get_rooms_by_capacity(min_capacity: int, service: RoomService = Depends(get_room_service)):
    rooms = service.find_room_by_capacity(min_capacity)
    return StandardResponse(data=rooms)
