from sqlalchemy import Column, String, Integer, ForeignKey, DateTime
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class RecoveryPlan(Base):
    __tablename__ = "recovery_plans"

    plan_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    incident_id = Column(String, ForeignKey("incidents.incident_id"))
    plan_name = Column(String)
    replacement_faculty = Column(String)
    replacement_room = Column(String)
    score = Column(Integer)
    reasoning = Column(String)
    status = Column(String, default="Pending")
    created_at = Column(DateTime, default=datetime.utcnow)

    incident = relationship("Incident", back_populates="recovery_plans")
