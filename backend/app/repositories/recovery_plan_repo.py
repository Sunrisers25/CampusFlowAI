from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.recovery_plan import RecoveryPlan

class RecoveryPlanRepository(BaseRepository[RecoveryPlan]):
    def __init__(self, db: Session):
        super().__init__(RecoveryPlan, db)

