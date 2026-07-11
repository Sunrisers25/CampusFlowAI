from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.incident import Incident

class IncidentRepository(BaseRepository[Incident]):
    def __init__(self, db: Session):
        super().__init__(Incident, db)

