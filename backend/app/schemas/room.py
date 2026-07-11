from pydantic import BaseModel
from typing import Optional

class RoomBase(BaseModel):
    room_number: str
    building: Optional[str] = None
    room_type: Optional[str] = None
    capacity: Optional[int] = None
    availability_status: str

class RoomResponse(RoomBase):
    room_id: str

    class Config:
        from_attributes = True
