import logging
from typing import List
from app.models.incident import Incident
from app.repositories.incident_repo import IncidentRepository
from app.core.exceptions import ResourceNotFoundException

logger = logging.getLogger(__name__)

class IncidentService:
    def __init__(self, incident_repo: IncidentRepository):
        self.repo = incident_repo

    def create_incident(self, incident_data: dict) -> Incident:
        """Creates a new incident record."""
        logger.info(f"Creating new incident of type: {incident_data.get('incident_type')}")
        return self.repo.create(incident_data)

    def update_status(self, incident_id: str, status: str) -> Incident:
        """Updates the status of an existing incident."""
        logger.info(f"Updating incident {incident_id} to status: {status}")
        incident = self.repo.get_by_id(incident_id)
        if not incident:
            raise ResourceNotFoundException(f"Incident {incident_id} not found")
        return self.repo.update(incident, {"status": status})

    def get_active_incidents(self) -> List[Incident]:
        """Retrieves all open/active incidents."""
        logger.info("Fetching active incidents")
        all_incidents = self.repo.get_all()
        return [inc for inc in all_incidents if inc.status.lower() in ["open", "in progress"]]
