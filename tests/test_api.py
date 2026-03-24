"""End-to-end tests for the Quebec Union Agreement Explorer API."""
import os
import pytest
import httpx

BASE_URL = os.getenv("BASE_URL", "http://localhost:8000")


def test_health():
    with httpx.Client() as client:
        r = client.get(f"{BASE_URL}/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_get_workspaces():
    with httpx.Client() as client:
        r = client.get(f"{BASE_URL}/workspaces")
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    slugs = [w["slug"] for w in data]
    assert "tuac-500" in slugs
    assert "tuac-501" in slugs
    assert "cpe-csn" in slugs
    assert "sepb" in slugs
    assert "teamsters-1999" in slugs
    assert "metallos" in slugs
    assert len(data) == 6
    for w in data:
        assert "slug" in w
        assert "name" in w
        assert "description" in w


def test_search_all_workspaces():
    with httpx.Client(timeout=120.0) as client:
        r = client.post(
            f"{BASE_URL}/search",
            json={"query": "salaire", "workspaces": None},
        )
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    assert len(data) > 0
    for item in data:
        assert "workspace_slug" in item
        assert "workspace_name" in item


def test_search_specific_workspace():
    with httpx.Client(timeout=60.0) as client:
        r = client.post(
            f"{BASE_URL}/search",
            json={"query": "vacances", "workspaces": ["tuac-500"]},
        )
    assert r.status_code == 200
    data = r.json()
    assert len(data) == 1
    assert data[0]["workspace_slug"] == "tuac-500"


def test_ask():
    with httpx.Client(timeout=60.0) as client:
        r = client.post(
            f"{BASE_URL}/ask",
            json={
                "question": "Quelles sont les heures de travail par semaine?",
                "workspace": "tuac-500",
            },
        )
    assert r.status_code == 200
    data = r.json()
    assert "answer" in data
    assert "workspace_slug" in data
    assert data["workspace_slug"] == "tuac-500"


def test_compare():
    with httpx.Client(timeout=120.0) as client:
        r = client.post(
            f"{BASE_URL}/compare",
            json={
                "topic": "salaire minimum",
                "workspace_a": "tuac-500",
                "workspace_b": "cpe-csn",
            },
        )
    assert r.status_code == 200
    data = r.json()
    assert "topic" in data
    assert "workspace_a" in data
    assert "workspace_b" in data
    assert data["workspace_a"]["slug"] == "tuac-500"
    assert data["workspace_b"]["slug"] == "cpe-csn"


def test_ask_invalid_workspace():
    with httpx.Client() as client:
        r = client.post(
            f"{BASE_URL}/ask",
            json={"question": "test", "workspace": "nonexistent-workspace"},
        )
    assert r.status_code == 404
