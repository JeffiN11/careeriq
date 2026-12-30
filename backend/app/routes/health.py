"""Health monitoring endpoints."""

from fastapi import APIRouter

from backend.app.config import get_settings
from backend.app.schemas import HealthResponse


router = APIRouter(tags=["Health"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    """Confirm that the API server is responding."""

    settings = get_settings()

    return HealthResponse(
        status="healthy",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.app_environment,
        database="not_connected",
    )