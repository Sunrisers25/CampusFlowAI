from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class NotificationBase(BaseModel):
    recipient_type: str
    recipient_id: str
    message: str

class NotificationCreate(NotificationBase):
    pass

class NotificationResponse(NotificationBase):
    notification_id: str
    status: str
    sent_at: Optional[datetime] = None

    class Config:
        from_attributes = True
