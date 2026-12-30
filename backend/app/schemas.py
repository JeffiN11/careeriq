"""Pydantic response schemas for CareerIQ."""

from typing import Literal

from pydantic import BaseModel, Field


class WelcomeResponse(BaseModel):
    message: str
    version: str
    documentation: str
    environment: str


class HealthResponse(BaseModel):
    status: Literal["healthy"]
    service: str
    version: str
    environment: str
    database: str


class OccupationResponse(BaseModel):
    id: int
    title: str
    category: str
    province: str
    annual_salary: int = Field(ge=0)
    skills: list[str]


class OccupationListResponse(BaseModel):
    total: int
    data_type: Literal["fictional_demo"]
    occupations: list[OccupationResponse]