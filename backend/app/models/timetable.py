from sqlalchemy import Column, String, Integer, ForeignKey
from sqlalchemy.orm import relationship
import uuid

from app.models.base import Base

class Timetable(Base):
    __tablename__ = "timetable"

    timetable_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    department_id = Column(String, ForeignKey("departments.department_id"))
    semester = Column(Integer)
    section = Column(String)
    subject_id = Column(String, ForeignKey("subjects.subject_id"))
    faculty_id = Column(String, ForeignKey("faculty.faculty_id"))
    room_id = Column(String, ForeignKey("rooms.room_id"))
    day = Column(String)
    start_time = Column(String)
    end_time = Column(String)
    status = Column(String, default="Active")

    department = relationship("Department")
    subject = relationship("Subject", back_populates="timetables")
    faculty = relationship("Faculty", back_populates="timetables")
    room = relationship("Room", back_populates="timetables")
