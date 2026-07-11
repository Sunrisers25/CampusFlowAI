from sqlalchemy import Column, String, Integer, ForeignKey
from sqlalchemy.orm import relationship
import uuid

from app.models.base import Base

class Subject(Base):
    __tablename__ = "subjects"

    subject_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    subject_name = Column(String, nullable=False)
    subject_code = Column(String, unique=True, nullable=False)
    department_id = Column(String, ForeignKey("departments.department_id"))
    semester = Column(Integer)
    credits = Column(Integer)

    department = relationship("Department", back_populates="subjects")
    timetables = relationship("Timetable", back_populates="subject")
