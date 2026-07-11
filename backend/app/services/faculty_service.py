import logging
from typing import List, Optional
from app.models.faculty import Faculty
from app.repositories.faculty_repo import FacultyRepository
from app.core.exceptions import ResourceNotFoundException

logger = logging.getLogger(__name__)

class FacultyService:
    def __init__(self, faculty_repo: FacultyRepository):
        self.repo = faculty_repo

    def get_available_faculty(self) -> List[Faculty]:
        """Returns a list of all currently available faculty."""
        logger.info("Fetching available faculty")
        return self.repo.get_available()

    def get_faculty_schedule(self, faculty_id: str) -> List:
        """Returns the timetable associated with a specific faculty member."""
        logger.info(f"Fetching schedule for faculty {faculty_id}")
        faculty = self.repo.get_by_id(faculty_id)
        if not faculty:
            raise ResourceNotFoundException(f"Faculty {faculty_id} not found")
        return faculty.timetables

    def get_eligible_replacements(self, department_id: str, exclude_faculty_id: str) -> List[Faculty]:
        """Finds eligible replacement faculty within the same department."""
        logger.info(f"Finding eligible replacements in department {department_id}")
        available = self.repo.get_available()
        return [
            f for f in available 
            if f.department_id == department_id and f.faculty_id != exclude_faculty_id
        ]
