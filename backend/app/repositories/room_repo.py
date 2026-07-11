from sqlalchemy.orm import Session
from typing import List
from app.repositories.base import BaseRepository
from app.models.room import Room

class RoomRepository(BaseRepository[Room]):
    def __init__(self, db: Session):
        super().__init__(Room, db)

    def get_available(self) -> List[Room]:
        return self.db.query(Room).filter(Room.availability_status == "Available").all()

    def get_by_capacity(self, min_capacity: int) -> List[Room]:
        return self.db.query(Room).filter(Room.capacity >= min_capacity).all()

