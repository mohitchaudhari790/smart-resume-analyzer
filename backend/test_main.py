import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "message" in response.json()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_register_user():
    response = client.post(
        "/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpass123",
            "full_name": "Test User"
        }
    )
    # May fail if user exists, but tests the endpoint
    assert response.status_code in [201, 400]

def test_login_invalid_credentials():
    response = client.post(
        "/auth/login",
        data={
            "username": "invalid@example.com",
            "password": "wrongpass"
        }
    )
    assert response.status_code == 401

def test_unauthorized_access():
    response = client.get("/auth/me")
    assert response.status_code == 401
