from pydantic import BaseModel
from typing import Optional

class FacultyBase(BaseModel):
    faculty_name: str
    email: str
    department_id: Optional[str] = None
    designation: Optional[str] = None
    subjects_handled: Optional[str] = None
    availability_status: str
    daily_workload: int
    max_workload: int
    phone: Optional[str] = None

class FacultyResponse(FacultyBase):
    faculty_id: str

    class Config:
        from_attributes = True
