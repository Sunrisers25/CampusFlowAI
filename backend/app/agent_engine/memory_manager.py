import logging
from typing import Dict, Any, List
from app.services.memory_service import MemoryService

logger = logging.getLogger(__name__)

class MemoryManager:
    """
    Provides shared memory between agents.
    Persists memory using existing MemoryService, avoiding direct repository calls.
    """
    def __init__(self, memory_service: MemoryService):
        self.memory_service = memory_service

    def save_context(self, incident_id: str, agent_name: str, key: str, value: str) -> None:
        """Saves a specific memory point for an agent and incident."""
        logger.info(f"MemoryManager: Saving memory for incident {incident_id}, agent {agent_name}")
        self.memory_service.save_memory({
            "incident_id": incident_id,
            "agent_name": agent_name,
            "memory_type": "context",
            "memory_key": key,
            "memory_value": value
        })

    def retrieve_context(self, incident_id: str, agent_name: str) -> Dict[str, str]:
        """Retrieves all memory context for a specific agent and incident."""
        logger.info(f"MemoryManager: Retrieving memory for incident {incident_id}, agent {agent_name}")
        memories = self.memory_service.retrieve_memory(agent_name, incident_id)
        return {m.memory_key: m.memory_value for m in memories}
