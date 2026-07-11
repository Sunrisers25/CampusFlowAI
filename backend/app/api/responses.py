from typing import Generic, TypeVar, Any, Optional
from pydantic import BaseModel

DataT = TypeVar('DataT')

class StandardResponse(BaseModel, Generic[DataT]):
    success: bool = True
    message: str = "Operation successful"
    data: Optional[DataT] = None
