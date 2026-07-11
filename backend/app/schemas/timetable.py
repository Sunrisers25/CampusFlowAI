from pydantic import BaseModel
from typing import Optional

class TimetableBase(BaseModel):
    department_id: Optional[str] = None
    semester: Optional[int] = None
    section: Optional[str] = None
    subject_id: Optional[str] = None
    faculty_id: Optional[str] = None
    room_id: Optional[str] = None
    day: Optional[str] = None
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    status: str

class TimetableUpdate(BaseModel):
    faculty_id: Optional[str] = None
    room_id: Optional[str] = None
    status: Optional[str] = None

class TimetableResponse(TimetableBase):
    timetable_id: str

    class Config:
        from_attributes = True
