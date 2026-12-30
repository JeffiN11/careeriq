"""Illustrative occupation endpoints.

All records are fictional demonstration data.
These records are not live job vacancies.
"""

from fastapi import APIRouter, HTTPException, Query

from backend.app.schemas import (
    OccupationListResponse,
    OccupationResponse,
)


router = APIRouter(
    prefix="/occupations",
    tags=["Occupations"],
)


OCCUPATIONS = [
    OccupationResponse(
        id=1,
        title="Software Developer",
        category="Technology",
        province="Ontario",
        annual_salary=85000,
        skills=["Python", "JavaScript", "SQL", "Git"],
    ),
    OccupationResponse(
        id=2,
        title="Data Scientist",
        category="Data and AI",
        province="Ontario",
        annual_salary=95000,
        skills=["Python", "SQL", "Statistics", "Machine Learning"],
    ),
    OccupationResponse(
        id=3,
        title="IT Support Specialist",
        category="Technology",
        province="Ontario",
        annual_salary=55000,
        skills=["Windows", "Networking", "Troubleshooting"],
    ),
    OccupationResponse(
        id=4,
        title="Data Analyst",
        category="Data and AI",
        province="British Columbia",
        annual_salary=60000,
        skills=["SQL", "Excel", "Power BI", "Python"],
    ),
    OccupationResponse(
        id=5,
        title="Business Analyst",
        category="Business",
        province="Alberta",
        annual_salary=78000,
        skills=["Excel", "SQL", "Requirements Analysis"],
    ),
    OccupationResponse(
        id=6,
        title="Cybersecurity Analyst",
        category="Cybersecurity",
        province="Quebec",
        annual_salary=80000,
        skills=["Networking", "Linux", "Security Monitoring"],
    ),
]


@router.get("", response_model=OccupationListResponse)
def list_occupations(
    province: str | None = Query(default=None, max_length=100),
    category: str | None = Query(default=None, max_length=100),
    search: str | None = Query(default=None, max_length=100),
) -> OccupationListResponse:
    """Return fictional occupations with optional filters."""

    results = OCCUPATIONS

    if province:
        results = [
            item for item in results
            if item.province.casefold() == province.strip().casefold()
        ]

    if category:
        results = [
            item for item in results
            if item.category.casefold() == category.strip().casefold()
        ]

    if search:
        term = search.strip().casefold()

        results = [
            item for item in results
            if term in item.title.casefold()
            or any(term in skill.casefold() for skill in item.skills)
        ]

    return OccupationListResponse(
        total=len(results),
        data_type="fictional_demo",
        occupations=results,
    )


@router.get(
    "/{occupation_id}",
    response_model=OccupationResponse,
)
def get_occupation(occupation_id: int) -> OccupationResponse:
    """Return one fictional occupation by its identifier."""

    for occupation in OCCUPATIONS:
        if occupation.id == occupation_id:
            return occupation

    raise HTTPException(
        status_code=404,
        detail="Occupation not found.",
    )