import time
import logging
from abc import ABC, abstractmethod
from typing import Any
from app.agent_engine.context import Context
from app.agent_engine.tool_manager import ToolManager
from app.agent_engine.memory_manager import MemoryManager

logger = logging.getLogger(__name__)

class BaseAgent(ABC):
    """
    Abstract Base Class for all specialized agents in CampusFlow.
    Enforces a strict lifecycle and execution boundaries.
    """
    def __init__(self, name: str, tool_manager: ToolManager, memory_manager: MemoryManager):
        self.name = name
        self.tool_manager = tool_manager
        self.memory_manager = memory_manager

    def invoke(self, context: Context) -> Any:
        """Wrapper method that handles logging and lifecycle."""
        start_time = time.time()
        logger.info(f"Agent [{self.name}]: Started")
        
        try:
            self.initialize()
            if not self.validate(context):
                raise ValueError(f"Agent [{self.name}]: Context validation failed.")
            
            result = self.execute(context)
            
            exec_time = time.time() - start_time
            logger.info(f"Agent [{self.name}]: Finished (Execution Time: {exec_time:.4f}s)")
            logger.info(f"Agent [{self.name}]: Returned Result: {result}")
            
            return result
        except Exception as e:
            exec_time = time.time() - start_time
            logger.error(f"Agent [{self.name}]: Error occurred: {str(e)} (Execution Time: {exec_time:.4f}s)")
            raise e
        finally:
            self.cleanup()

    @abstractmethod
    def initialize(self):
        """Setup actions before execution."""
        pass

    @abstractmethod
    def validate(self, context: Context) -> bool:
        """Validates that the context has everything the agent needs."""
        pass

    @abstractmethod
    def execute(self, context: Context) -> Any:
        """Core logic. Must only use tool_manager and memory_manager."""
        pass

    @abstractmethod
    def cleanup(self):
        """Teardown actions after execution."""
        pass
