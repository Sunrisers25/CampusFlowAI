from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.department import Department

class DepartmentRepository(BaseRepository[Department]):
    def __init__(self, db: Session):
        super().__init__(Department, db)
