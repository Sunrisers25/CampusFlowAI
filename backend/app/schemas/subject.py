from pydantic import BaseModel
from typing import Optional

class SubjectBase(BaseModel):
    subject_name: str
    subject_code: str
    department_id: Optional[str] = None
    semester: Optional[int] = None
    credits: Optional[int] = None

class SubjectResponse(SubjectBase):
    subject_id: str

    class Config:
        from_attributes = True
