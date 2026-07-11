import logging
from typing import List
from app.models.department import Department
from app.repositories.department_repo import DepartmentRepository

logger = logging.getLogger(__name__)

class DepartmentService:
    def __init__(self, department_repo: DepartmentRepository):
        self.repo = department_repo

    def get_all_departments(self) -> List[Department]:
        """Retrieves all departments."""
        logger.info("Fetching all departments")
        return self.repo.get_all()
