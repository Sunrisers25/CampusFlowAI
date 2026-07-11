export interface StandardResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface Incident {
  incident_id: string;
  incident_type: string;
  description: string;
  reported_by: string;
  faculty_id?: string;
  room_id?: string;
  priority: string;
  status: string;
  created_at: string;
  resolved_at?: string;
}

export interface Task {
  task_id: string;
  task_name: string;
  assigned_agent: string;
  status: string;
  priority: number;
  retry_count: number;
  execution_time: number;
}

export interface AIRecoveryPlan {
  name: string;
  ReplacementFaculty: string;
  ReplacementRoom: string;
  AffectedClasses: string;
  Reason: string;
  Score: number;
  Confidence: string;
}

export interface RecoveryPlan {
  plan_id: string;
  incident_id: string;
  plan_name?: string;
  replacement_faculty?: string;
  replacement_room?: string;
  score?: number;
  reasoning?: string;
  status: string;
  created_at: string;
}

export interface WorkflowStatus {
  workflow_status: string;
  completed_tasks: string[];
  failed_tasks: string[];
  pending_tasks: string[];
  recovery_plans: AIRecoveryPlan[];
}

export interface DashboardStatistics {
  active_incident_count: number;
  available_faculty_count: number;
  available_room_count: number;
  ai_insights?: string[];
}

export interface DashboardData {
  active_incidents: Incident[];
  available_faculty: any[];
  available_rooms: any[];
  recovery_plans: RecoveryPlan[];
  statistics: DashboardStatistics;
}
