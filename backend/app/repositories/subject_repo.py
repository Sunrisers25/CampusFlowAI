from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.subject import Subject

class SubjectRepository(BaseRepository[Subject]):
    def __init__(self, db: Session):
        super().__init__(Subject, db)
