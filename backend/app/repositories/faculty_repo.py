from sqlalchemy.orm import Session
from typing import List
from app.repositories.base import BaseRepository
from app.models.faculty import Faculty

class FacultyRepository(BaseRepository[Faculty]):
    def __init__(self, db: Session):
        super().__init__(Faculty, db)

    def get_available(self) -> List[Faculty]:
        return self.db.query(Faculty).filter(Faculty.availability_status == "Available").all()

