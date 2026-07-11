from pydantic import BaseModel
from typing import Optional

class DepartmentBase(BaseModel):
    department_name: str
    department_code: str
    hod_name: Optional[str] = None

class DepartmentResponse(DepartmentBase):
    department_id: str

    class Config:
        from_attributes = True
