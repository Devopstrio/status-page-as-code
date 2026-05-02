from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, status, incidents, subscriptions, audit, metrics
)

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(status.router, prefix="/status", tags=["status"])
api_router.include_router(incidents.router, prefix="/incidents", tags=["incidents"])
api_router.include_router(subscriptions.router, prefix="/subscribe", tags=["subscriptions"])
api_router.include_router(audit.router, prefix="/audit", tags=["audit"])
api_router.include_router(metrics.router, prefix="/metrics", tags=["metrics"])
