from sqlalchemy import Column, String, Integer, ForeignKey, DateTime
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class Faculty(Base):
    __tablename__ = "faculty"

    faculty_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    faculty_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    department_id = Column(String, ForeignKey("departments.department_id"))
    designation = Column(String)
    subjects_handled = Column(String) # Comma separated for MVP
    availability_status = Column(String, default="Available")
    daily_workload = Column(Integer, default=0)
    max_workload = Column(Integer, default=4)
    phone = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    department = relationship("Department", back_populates="faculty")
    timetables = relationship("Timetable", back_populates="faculty")
    incidents = relationship("Incident", back_populates="faculty")
