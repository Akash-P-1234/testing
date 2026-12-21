from fastapi.testclient import TestClient
from backend.main import app

def test_health():
    with TestClient(app) as client:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"

def test_task_crud():
    with TestClient(app) as client:
        created = client.post("/api/tasks", json={
            "title": "Test release workflow",
            "description": "Created by automated test"
        })
        assert created.status_code == 201
        task_id = created.json()["id"]
        assert created.json()["status"] == "todo"

        listed = client.get("/api/tasks")
        assert listed.status_code == 200
        assert any(task["id"] == task_id for task in listed.json())

        updated = client.patch(f"/api/tasks/{task_id}", json={"status": "done"})
        assert updated.status_code == 200
        assert updated.json()["status"] == "done"

        deleted = client.delete(f"/api/tasks/{task_id}")
        assert deleted.status_code == 204

def test_invalid_task_title():
    with TestClient(app) as client:
        response = client.post("/api/tasks", json={"title": "x"})
        assert response.status_code == 422
