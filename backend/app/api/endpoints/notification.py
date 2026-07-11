from fastapi import APIRouter, Depends
from typing import List
from app.api.dependencies import get_notification_service
from app.api.responses import StandardResponse
from app.schemas.notification import NotificationCreate, NotificationResponse
from app.services.notification_service import NotificationService

router = APIRouter()

@router.post("/", response_model=StandardResponse[NotificationResponse])
def create_notification(
    notification: NotificationCreate, 
    service: NotificationService = Depends(get_notification_service)
):
    new_notif = service.create_notification(notification.model_dump())
    return StandardResponse(data=new_notif)

@router.post("/{notification_id}/send", response_model=StandardResponse[NotificationResponse])
def send_notification(
    notification_id: str, 
    service: NotificationService = Depends(get_notification_service)
):
    sent = service.send_notification(notification_id)
    return StandardResponse(data=sent)

@router.post("/{notification_id}/simulate", response_model=StandardResponse[bool])
def simulate_delivery(
    notification_id: str, 
    service: NotificationService = Depends(get_notification_service)
):
    success = service.simulate_delivery(notification_id)
    return StandardResponse(data=success)
