from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.timetable import Timetable

class TimetableRepository(BaseRepository[Timetable]):
    def __init__(self, db: Session):
        super().__init__(Timetable, db)

