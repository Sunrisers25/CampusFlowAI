import logging
from typing import List
from app.models.room import Room
from app.repositories.room_repo import RoomRepository

logger = logging.getLogger(__name__)

class RoomService:
    def __init__(self, room_repo: RoomRepository):
        self.repo = room_repo

    def get_available_rooms(self) -> List[Room]:
        """Retrieves all available rooms."""
        logger.info("Fetching available rooms")
        return self.repo.get_available()

    def find_room_by_capacity(self, min_capacity: int) -> List[Room]:
        """Finds rooms meeting a minimum capacity requirement."""
        logger.info(f"Finding rooms with min capacity: {min_capacity}")
        return self.repo.get_by_capacity(min_capacity)
