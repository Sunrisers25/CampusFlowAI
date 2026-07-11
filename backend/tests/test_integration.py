from fastapi.testclient import TestClient
from app.main import app
import time

client = TestClient(app)

def test_full_api_workflow():
    # 1. Create Incident
    payload = {
        "incident_type": "Faculty Absence",
        "description": "Dr. Smith is sick",
        "reported_by": "System",
        "faculty_id": "fac-001",
        "room_id": "Lab 1",
        "status": "Open"
    }
    
    response = client.post("/api/v1/incidents/", json=payload)
    assert response.status_code == 200
    data = response.json()["data"]
    incident_id = data["incident_id"]
    
    # 2. Wait for background task to process (simulated sleep just in case, though TestClient might run it synchronously)
    time.sleep(1)
    
    # 3. Execute Workflow / Get Status
    response = client.post(f"/api/v1/workflows/{incident_id}/execute")
    assert response.status_code == 200
    workflow_data = response.json()["data"]
    
    assert workflow_data["workflow_status"] == "Completed"
    assert "Schedule Analysis" in workflow_data["completed_tasks"]
    assert "Recovery Planning" in workflow_data["completed_tasks"]
    assert len(workflow_data["recovery_plans"]) > 0
    assert workflow_data["recovery_plans"][0]["score"] == 95
