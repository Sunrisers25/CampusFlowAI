from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.agent_memory import AgentMemory

class AgentMemoryRepository(BaseRepository[AgentMemory]):
    def __init__(self, db: Session):
        super().__init__(AgentMemory, db)
