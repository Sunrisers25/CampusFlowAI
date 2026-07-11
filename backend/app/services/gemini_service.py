import os
import logging
from typing import List, Optional
from pydantic import BaseModel, Field

try:
    from google import genai
    from google.genai import types
except ImportError:
    genai = None
    types = None

logger = logging.getLogger(__name__)

class CoordinatorExplanationResponse(BaseModel):
    objective: str = Field(description="A clear objective for the recovery workflow.")
    priority: str = Field(description="Priority of the incident (e.g. High, Medium, Low).")
    summary: str = Field(description="A brief summary of the incident and intended workflow.")
    reasoning: str = Field(description="An explanation of WHY this deterministic workflow is appropriate.")
    risk_level: str = Field(description="Assessed risk level (e.g. Low, Moderate, High).")
    confidence: int = Field(description="Confidence score from 1 to 100.")

class PlanExplanationResponse(BaseModel):
    selected_plan: str = Field(description="The name of the selected plan.")
    reasoning: List[str] = Field(description="An array of distinct points explaining why this plan is the best choice.")
    advantages: List[str] = Field(description="An array of advantages of the selected plan.")
    tradeoffs: List[str] = Field(description="An array of tradeoffs or disadvantages of the selected plan.")
    confidence: int = Field(description="Confidence score from 1 to 100.")

class InsightResponse(BaseModel):
    insights: List[str] = Field(description="A list of exactly 4 concise business insights.")

from app.core.config import settings

class GeminiService:
    def __init__(self):
        self.api_key = settings.gemini_api_key
        if self.api_key and genai:
            self.client = genai.Client(api_key=self.api_key)
            self.model = 'gemini-2.5-flash'
        else:
            self.client = None
            logger.warning("GeminiService: GEMINI_API_KEY not found or google-genai not installed. AI enhancements disabled.")

    def explain_coordinator_workflow(self, incident: dict, tasks: List[str]) -> Optional[dict]:
        """Generates an explanation for the deterministically generated workflow."""
        if not self.client:
            return None
        
        prompt = f"""
        You are the AI Advisor for a University Operations Center.
        The deterministic workflow engine has generated the following task sequence for an incident:
        
        Incident Type: {incident.get('incident_type')}
        Affected Faculty: {incident.get('faculty_id')}
        Affected Room: {incident.get('room_id')}
        Generated Tasks: {tasks}
        
        Generate a professional explanation of this workflow, including objective, priority, summary, reasoning, risk level, and confidence.
        """
        
        try:
            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=CoordinatorExplanationResponse,
                ),
            )
            return response.parsed.model_dump() if response.parsed else None
        except Exception as e:
            logger.error(f"GeminiService explain_coordinator_workflow failed: {str(e)}")
            return None

    def explain_recovery_plan(self, incident: dict, selected_plan: dict, alternative_plans: List[dict]) -> Optional[dict]:
        """Explains why a deterministically selected plan is the optimal choice."""
        if not self.client:
            return None
            
        prompt = f"""
        You are the AI Recovery Advisor. 
        Incident: {incident.get('incident_type')} affecting {incident.get('faculty_id') or incident.get('room_id')}.
        
        The deterministic engine has selected the following best plan:
        {selected_plan}
        
        Over these alternatives:
        {alternative_plans}
        
        Analyze the selected plan and provide a detailed explanation of why it was chosen, outlining advantages, tradeoffs, and a confidence score.
        """
        
        try:
            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=PlanExplanationResponse,
                ),
            )
            return response.parsed.model_dump() if response.parsed else None
        except Exception as e:
            logger.error(f"GeminiService explain_recovery_plan failed: {str(e)}")
            return None

    def generate_notification_text(self, incident: dict, selected_plan: dict) -> str:
        """Generates a human-readable notification text based on the resolution."""
        if not self.client:
            return f"Incident {incident.get('incident_type')} resolved with {selected_plan.get('name', 'Fallback Plan')}."
            
        prompt = f"""
        Write a single, concise, professional sentence to notify students/faculty of a schedule change.
        Do not use bolding or markdown. Just the raw string.
        Incident Type: {incident.get('incident_type')}
        Replacement Faculty: {selected_plan.get('Replacement Faculty', 'TBA')}
        Replacement Room: {selected_plan.get('Replacement Room', 'TBA')}
        """
        try:
            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt
            )
            return response.text.strip()
        except Exception as e:
            logger.error(f"GeminiService generate_notification_text failed: {str(e)}")
            return f"Incident {incident.get('incident_type')} resolved with {selected_plan.get('name', 'Fallback Plan')}."

    def generate_incident_summary(self, incident: dict, plan: dict) -> str:
        """Generates a brief summary of the resolution."""
        if not self.client:
            return "AI Summary unavailable."
            
        prompt = f"""
        Write a concise, professional, 2-sentence summary of this resolved incident:
        Incident Type: {incident.get('incident_type')}
        Selected Plan: {plan.get('name')}
        Replacement Faculty: {plan.get('Replacement Faculty')}
        Replacement Room: {plan.get('Replacement Room')}
        """
        try:
            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt
            )
            return response.text.strip()
        except Exception as e:
            logger.error(f"GeminiService generate_incident_summary failed: {str(e)}")
            return "AI Summary unavailable."

    def generate_dashboard_insights(self, stats: dict) -> List[str]:
        """Generates 4 business insights for the dashboard."""
        if not self.client:
            return [
                "Faculty availability is being monitored.",
                "System is operating under deterministic fallback.",
                "AI insights are currently offline.",
                "Ensure GEMINI_API_KEY is configured."
            ]
            
        prompt = f"""
        You are the AI Operations Director. Based on these live statistics:
        Active Incidents: {stats.get('active_incident_count')}
        Available Faculty: {stats.get('available_faculty_count')}
        Available Rooms: {stats.get('available_room_count')}
        
        Generate exactly 4 concise, professional, and diverse business insights (e.g. trends, resource warnings). Do not return markdown or lists, just the raw strings in the JSON array.
        """
        try:
            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=InsightResponse,
                ),
            )
            if response.parsed and response.parsed.insights:
                return response.parsed.insights
            return []
        except Exception as e:
            logger.error(f"GeminiService generate_dashboard_insights failed: {str(e)}")
            return ["Error fetching insights."]
