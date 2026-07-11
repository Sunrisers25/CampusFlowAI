import logging
from typing import List, Optional
from app.models.timetable import Timetable
from app.repositories.timetable_repo import TimetableRepository
from app.core.exceptions import ResourceNotFoundException

logger = logging.getLogger(__name__)

class TimetableService:
    def __init__(self, timetable_repo: TimetableRepository):
        self.repo = timetable_repo

    def get_day_schedule(self, day: str) -> List[Timetable]:
        """Retrieves the full schedule for a specific day."""
        logger.info(f"Fetching schedule for day: {day}")
        all_schedules = self.repo.get_all()
        return [t for t in all_schedules if t.day.lower() == day.lower()]

    def get_conflicts(self, faculty_id: str, room_id: str, day: str, start_time: str) -> List[Timetable]:
        """Detects scheduling conflicts for a given faculty and room at a specific time."""
        logger.info(f"Checking conflicts for faculty {faculty_id} and room {room_id} on {day} at {start_time}")
        day_schedule = self.get_day_schedule(day)
        conflicts = []
        for t in day_schedule:
            if t.start_time == start_time and (t.faculty_id == faculty_id or t.room_id == room_id):
                conflicts.append(t)
        return conflicts

    def update_schedule(self, timetable_id: str, update_data: dict) -> Timetable:
        """Updates a specific schedule entry."""
        logger.info(f"Updating schedule {timetable_id}")
        t = self.repo.get_by_id(timetable_id)
        if not t:
            raise ResourceNotFoundException(f"Timetable entry {timetable_id} not found")
        return self.repo.update(t, update_data)
