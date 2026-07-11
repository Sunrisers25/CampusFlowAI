import logging
from typing import List
from app.models.subject import Subject
from app.repositories.subject_repo import SubjectRepository

logger = logging.getLogger(__name__)

class SubjectService:
    def __init__(self, subject_repo: SubjectRepository):
        self.repo = subject_repo

    def get_all_subjects(self) -> List[Subject]:
        """Retrieves all subjects."""
        logger.info("Fetching all subjects")
        return self.repo.get_all()
