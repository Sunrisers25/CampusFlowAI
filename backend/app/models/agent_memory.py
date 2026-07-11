from sqlalchemy import Column, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class AgentMemory(Base):
    __tablename__ = "agent_memory"

    memory_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    incident_id = Column(String, ForeignKey("incidents.incident_id"))
    agent_name = Column(String)
    memory_type = Column(String)
    memory_key = Column(String)
    memory_value = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)

    incident = relationship("Incident", back_populates="agent_memory")
