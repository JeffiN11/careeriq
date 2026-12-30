"""Automated tests for the CareerIQ API."""

from fastapi.testclient import TestClient

from backend.app.main import app
from backend.app.config import get_settings


client = TestClient(app)
prefix = get_settings().api_prefix


def test_root():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["message"] == "Welcome to CareerIQ API"


def test_health_check():
    response = client.get(f"{prefix}/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
    assert response.json()["database"] == "not_connected"


def test_list_occupations():
    response = client.get(f"{prefix}/occupations")

    assert response.status_code == 200
    assert response.json()["total"] == 6
    assert response.json()["data_type"] == "fictional_demo"


def test_filter_by_province():
    response = client.get(
        f"{prefix}/occupations",
        params={"province": "Ontario"},
    )

    assert response.status_code == 200
    assert response.json()["total"] == 3


def test_filter_by_category():
    response = client.get(
        f"{prefix}/occupations",
        params={"category": "Technology"},
    )

    assert response.status_code == 200
    assert response.json()["total"] == 2


def test_search_occupations():
    response = client.get(
        f"{prefix}/occupations",
        params={"search": "Python"},
    )

    assert response.status_code == 200
    assert response.json()["total"] == 3


def test_combined_filters():
    response = client.get(
        f"{prefix}/occupations",
        params={
            "province": "Ontario",
            "category": "Technology",
        },
    )

    assert response.status_code == 200
    assert response.json()["total"] == 2


def test_get_single_occupation():
    response = client.get(f"{prefix}/occupations/1")

    assert response.status_code == 200
    assert response.json()["title"] == "Software Developer"


def test_occupation_not_found():
    response = client.get(f"{prefix}/occupations/999")

    assert response.status_code == 404


def test_invalid_occupation_id():
    response = client.get(f"{prefix}/occupations/invalid")

    assert response.status_code == 422


def test_empty_filter_result():
    response = client.get(
        f"{prefix}/occupations",
        params={"province": "Unknown"},
    )

    assert response.status_code == 200
    assert response.json()["total"] == 0
    assert response.json()["occupations"] == []


def test_swagger_documentation():
    response = client.get("/docs")

    assert response.status_code == 200