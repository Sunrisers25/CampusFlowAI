from sqlalchemy import Column, String, ForeignKey, DateTime, Float
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class AgentLog(Base):
    __tablename__ = "agent_logs"

    log_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    incident_id = Column(String, ForeignKey("incidents.incident_id"))
    agent_name = Column(String)
    action = Column(String)
    execution_time = Column(Float)
    status = Column(String)
    message = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)

    incident = relationship("Incident", back_populates="agent_logs")
