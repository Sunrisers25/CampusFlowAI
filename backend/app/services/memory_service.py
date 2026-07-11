import logging
from typing import List, Optional
from app.models.agent_memory import AgentMemory
from app.repositories.agent_memory_repo import AgentMemoryRepository

logger = logging.getLogger(__name__)

class MemoryService:
    def __init__(self, memory_repo: AgentMemoryRepository):
        self.repo = memory_repo

    def save_memory(self, memory_data: dict) -> AgentMemory:
        """Saves contextual memory for an agent."""
        agent_name = memory_data.get('agent_name')
        incident_id = memory_data.get('incident_id')
        memory_key = memory_data.get('memory_key')
        
        logger.info(f"Saving memory key: {memory_key} for agent: {agent_name}")
        
        existing_memories = self.retrieve_memory(agent_name, str(incident_id))
        existing = next((m for m in existing_memories if m.memory_key == memory_key), None)
        
        if existing:
            update_data = {"memory_value": memory_data.get('memory_value')}
            if hasattr(existing, 'updated_at'):
                from datetime import datetime
                update_data['updated_at'] = datetime.utcnow()
            return self.repo.update(existing, update_data)
            
        return self.repo.create(memory_data)

    def retrieve_memory(self, agent_name: str, incident_id: str) -> List[AgentMemory]:
        """Retrieves memory context for a specific agent and incident."""
        logger.info(f"Retrieving memory for agent {agent_name} on incident {incident_id}")
        return self.repo.db.query(AgentMemory).filter(
            AgentMemory.agent_name == agent_name,
            AgentMemory.incident_id == incident_id
        ).all()

    def clear_memory(self, agent_name: str, incident_id: str) -> bool:
        """Clears memory for a specific agent and incident."""
        logger.info(f"Clearing memory for agent {agent_name} on incident {incident_id}")
        memories = self.retrieve_memory(agent_name, incident_id)
        success = True
        for m in memories:
            if not self.repo.delete(m.memory_id):
                success = False
        return success
