from sqlalchemy import Column, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class Incident(Base):
    __tablename__ = "incidents"

    incident_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    incident_type = Column(String, nullable=False)
    reported_by = Column(String)
    faculty_id = Column(String, ForeignKey("faculty.faculty_id"), nullable=True)
    room_id = Column(String, ForeignKey("rooms.room_id"), nullable=True)
    description = Column(String)
    priority = Column(String, default="Normal")
    status = Column(String, default="Open")
    created_at = Column(DateTime, default=datetime.utcnow)
    resolved_at = Column(DateTime, nullable=True)

    faculty = relationship("Faculty", back_populates="incidents")
    room = relationship("Room", back_populates="incidents")
    recovery_plans = relationship("RecoveryPlan", back_populates="incident")
    agent_memory = relationship("AgentMemory", back_populates="incident")
    agent_logs = relationship("AgentLog", back_populates="incident")
