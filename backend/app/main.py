"""CareerIQ FastAPI application entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.config import get_settings
from backend.app.routes import health, jobs
from backend.app.schemas import WelcomeResponse


settings = get_settings()


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=(
        "Canadian career intelligence platform. "
        "Current occupation records are fictional demonstration data."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["Accept", "Content-Type"],
)


app.include_router(
    health.router,
    prefix=settings.api_prefix,
)

app.include_router(
    jobs.router,
    prefix=settings.api_prefix,
)


@app.get(
    "/",
    response_model=WelcomeResponse,
    tags=["General"],
)
def root() -> WelcomeResponse:
    """Return basic information about the API."""

    return WelcomeResponse(
        message="Welcome to CareerIQ API",
        version=settings.app_version,
        documentation="/docs",
        environment=settings.app_environment,
    )