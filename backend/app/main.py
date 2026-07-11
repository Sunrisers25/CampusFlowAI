from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.router import api_router
from app.api.error_handlers import register_exception_handlers

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    servers=[
        {"url": "http://127.0.0.1:8000", "description": "Local environment"}
    ]
)

import logging
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    if not settings.gemini_api_key:
        logger.warning("Gemini API key not found. AI features will use fallback responses.")

# Set up CORS
import os
env_origins = os.getenv("ALLOWED_ORIGINS", "")
dynamic_origins = [o.strip() for o in env_origins.split(",") if o.strip()]

allow_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:8000",
    "http://127.0.0.1:8000"
] + dynamic_origins

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register exception handlers
register_exception_handlers(app)

# Include API router
app.include_router(api_router, prefix=settings.API_V1_STR)
