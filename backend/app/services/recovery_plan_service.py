import logging
from typing import List, Optional
from app.models.recovery_plan import RecoveryPlan
from app.repositories.recovery_plan_repo import RecoveryPlanRepository
from app.core.exceptions import ResourceNotFoundException, BusinessLogicException

logger = logging.getLogger(__name__)

class RecoveryPlanService:
    def __init__(self, plan_repo: RecoveryPlanRepository):
        self.repo = plan_repo

    def create_plan(self, plan_data: dict) -> RecoveryPlan:
        """Creates a new recovery plan."""
        logger.info(f"Creating new recovery plan for incident {plan_data.get('incident_id')}")
        return self.repo.create(plan_data)

    def get_best_plan(self, incident_id: str) -> Optional[RecoveryPlan]:
        """Retrieves the recovery plan with the highest score for a given incident."""
        logger.info(f"Finding best plan for incident {incident_id}")
        plans = self.repo.get_all()
        incident_plans = [p for p in plans if p.incident_id == incident_id]
        if not incident_plans:
            return None
        # Sort by score descending
        incident_plans.sort(key=lambda x: x.score or 0, reverse=True)
        return incident_plans[0]

    def approve_plan(self, plan_id: str) -> RecoveryPlan:
        """Approves a recovery plan."""
        logger.info(f"Approving recovery plan {plan_id}")
        plan = self.repo.get_by_id(plan_id)
        if not plan:
            raise ResourceNotFoundException(f"Plan {plan_id} not found")
        if plan.status == "Approved":
            raise BusinessLogicException(f"Plan {plan_id} is already approved")
        return self.repo.update(plan, {"status": "Approved"})

    def reject_plan(self, plan_id: str) -> RecoveryPlan:
        """Rejects a recovery plan."""
        logger.info(f"Rejecting recovery plan {plan_id}")
        plan = self.repo.get_by_id(plan_id)
        if not plan:
            raise ResourceNotFoundException(f"Plan {plan_id} not found")
        return self.repo.update(plan, {"status": "Rejected"})
