from sqlalchemy import Column, String, DateTime
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.models.base import Base

class Department(Base):
    __tablename__ = "departments"

    department_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    department_name = Column(String, nullable=False)
    department_code = Column(String, unique=True, nullable=False)
    hod_name = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    faculty = relationship("Faculty", back_populates="department")
    subjects = relationship("Subject", back_populates="department")
