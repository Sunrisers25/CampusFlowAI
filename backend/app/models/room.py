from sqlalchemy import Column, String, Integer, DateTime
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class Room(Base):
    __tablename__ = "rooms"

    room_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    room_number = Column(String, unique=True, nullable=False)
    building = Column(String)
    room_type = Column(String)
    capacity = Column(Integer)
    availability_status = Column(String, default="Available")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    timetables = relationship("Timetable", back_populates="room")
    incidents = relationship("Incident", back_populates="room")
