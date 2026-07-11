from fastapi import Request
from fastapi.responses import JSONResponse
from app.core.exceptions import ResourceNotFoundException, BusinessLogicException, ValidationException

async def resource_not_found_handler(request: Request, exc: ResourceNotFoundException):
    return JSONResponse(
        status_code=404,
        content={"success": False, "message": str(exc), "data": None}
    )

async def business_logic_handler(request: Request, exc: BusinessLogicException):
    return JSONResponse(
        status_code=400,
        content={"success": False, "message": str(exc), "data": None}
    )

async def validation_handler(request: Request, exc: ValidationException):
    return JSONResponse(
        status_code=422,
        content={"success": False, "message": str(exc), "data": None}
    )

def register_exception_handlers(app):
    app.add_exception_handler(ResourceNotFoundException, resource_not_found_handler)
    app.add_exception_handler(BusinessLogicException, business_logic_handler)
    app.add_exception_handler(ValidationException, validation_handler)
