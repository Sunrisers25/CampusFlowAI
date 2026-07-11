CampusFlow AI Backend — Architecture Reference (for Frontend Work)

  - Layering: Frontend → FastAPI (REST) → Agent Engine → Specialized Agents → Tool Manager → 
  Services → Repositories → SQLite. Frontend should only ever talk to the FastAPI layer, never    
  assume anything about internals below it.
  - API entry points for triggering work: POST /api/v1/incidents/ creates an incident and fires   
  the agent workflow as a background task (fire-and-forget — response returns immediately with the
  created incident); POST /api/v1/workflows/{incident_id}/execute runs the same workflow
  synchronously and returns the final status + recovery plan in the response body.
  - API response shape: every endpoint returns StandardResponse[T] = {success, message, data} —   
  the frontend should always unwrap .data and can rely on .success/.message for error display.    
  - Resource CRUD endpoints: departments, faculty, subjects, rooms, timetable, incidents,
  recovery-plans, notifications, dashboard, plus health — each is a thin router backed by one     
  service.
  - Dashboard endpoint (GET /api/v1/dashboard/) aggregates active incidents, available faculty,   
  available rooms, and recovery plans into one payload — the natural single call for a
  landing/overview screen.
  - Coordinator (agent_engine/coordinator.py) is the workflow entry point: given an incident, it  
  formulates an objective, builds an ordered Task list (6 fixed tasks mapped to 6 agents), and    
  hands it to the WorkflowEngine.
  - Agent execution order: ScheduleAgent → FacultyAgent → ResourceAgent → RecoveryAgent →
  NotificationAgent → AnalyticsAgent, dispatched one at a time by Dispatcher, which looks up each 
  agent by name and calls a fixed invoke() lifecycle (initialize → validate → execute → cleanup). 
  - WorkflowEngine drives execution via a while True loop that repeatedly picks the next
  incomplete task, retries failed tasks up to max_retries=3, and tracks state
  (Pending/Running/Waiting/Completed/Failed/Cancelled) — this is the state a UI would poll/display
  for a live workflow.
  - Dynamic Replanning now works end-to-end: if a task exhausts its retries,
  WorkflowEngine.replan() requests a fallback plan from Coordinator (currently a 2-task emergency 
  plan: NotificationAgent → AnalyticsAgent), preserves already-completed tasks, splices in the new
  tasks, and resumes execution in the same call — the final state returned reflects the real      
  outcome (Completed or Failed), not a fake "in progress" state.
  - Replan history is recorded to agent memory under agent_name="WorkflowEngine",
  memory_key="replanning_history" (old plan, new plan, reason, timestamp) — useful if the frontend
  wants to show "this incident was auto-replanned" in a timeline/audit view, though repeated      
  replans on the same incident can currently overwrite each other non-deterministically (known    
  issue, not yet fixed).
  - ToolManager is a name→callable registry that agents use instead of importing services directly
  (TimetableTool, FacultyTool, RoomTool, NotificationTool) — purely internal; frontend never      
  interacts with it, it just explains why some agent behavior looks like it's calling "real"      
  services under the hood.
  - MemoryManager provides cross-agent shared memory scoped by (incident_id, agent_name),
  persisted in the agent_memory table — this is how each agent's output threads to the next, and  
  it's the same mechanism /workflows/{id}/execute reads from to surface the "best recovery plan"  
  in its response.
  - Known frontend-relevant gap: recovery plans and notifications computed by the agent pipeline  
  are currently only written to agent memory, not persisted through
  RecoveryPlanService/NotificationService. That means GET /recovery-plans/... and GET
  /notifications/... endpoints will not show plans/notifications generated automatically by a     
  workflow run — only ones created directly via their own POST endpoints. If building a "recovery 
  plan" or "notifications" screen, source that data from the workflow-execute response (or agent  
  memory), not from those CRUD endpoints, until this is reconciled.
  - Several agents fall back to hardcoded/stub data (e.g., faculty replacement search, schedule   
  conflict detection, recovery plan scoring, analytics metrics) rather than fully data-driven     
  results — frontend should expect somewhat static-looking demo values in those specific fields   
  for now, not treat them as fully live computations.
  - No auth on any endpoint — every route is open; don't build any frontend assumption around user
  identity/permissions yet.