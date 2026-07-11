# CampusFlow AI
# Backend API Specification

Version: 1.0
Status: Approved

---

# 1. API Design Principles

The backend follows a RESTful API architecture.

Rules

- JSON only
- Stateless APIs
- Consistent responses
- Backend owns all business logic
- Frontend never directly accesses the database
- AI agents are triggered through backend services

Base URL

/api/v1

---

# 2. Standard Response Format

Success

{
    "success": true,
    "message": "Operation completed",
    "data": {}
}

Failure

{
    "success": false,
    "message": "Faculty unavailable",
    "error_code": "FACULTY_NOT_FOUND"
}

---

# 3. Incident APIs

## POST

/api/v1/incidents

Description

Create a new disruption.

Request

{
    "incident_type":"Faculty Absent",
    "faculty_id":"FAC001",
    "description":"Medical Leave",
    "priority":"High"
}

Response

{
    "incident_id":"INC001",
    "status":"Created"
}

---

## GET

/api/v1/incidents

Returns all incidents.

---

## GET

/api/v1/incidents/{incident_id}

Returns incident details.

---

## PATCH

/api/v1/incidents/{incident_id}

Update incident status.

Possible Status

Open

Planning

Resolved

Cancelled

---

# 4. Agent APIs

## POST

/api/v1/agents/run

Starts AI workflow.

Request

{
    "incident_id":"INC001"
}

Response

{
    "workflow":"Started"
}

---

## GET

/api/v1/agents/status

Returns

Coordinator

Running

Schedule

Completed

Faculty

Running

Recovery

Waiting

Notification

Pending

---

## GET

/api/v1/agents/logs

Returns execution history.

---

# 5. Recovery APIs

## GET

/api/v1/plans

Returns all plans.

---

## GET

/api/v1/plans/{incident_id}

Returns generated plans.

---

## POST

/api/v1/plans/{plan_id}/approve

Approves selected plan.

---

## POST

/api/v1/plans/{plan_id}/reject

Rejects plan.

Triggers replanning.

---

## POST

/api/v1/plans/replan

Runs Recovery Agent again.

---

# 6. Faculty APIs

GET

/api/v1/faculty

Returns all faculty.

---

GET

/api/v1/faculty/{faculty_id}

Returns faculty profile.

---

PATCH

/api/v1/faculty/{faculty_id}

Updates availability.

---

GET

/api/v1/faculty/available

Returns available faculty.

---

# 7. Room APIs

GET

/api/v1/rooms

Returns rooms.

---

GET

/api/v1/rooms/available

Returns available rooms.

---

PATCH

/api/v1/rooms/{room_id}

Update room availability.

---

# 8. Timetable APIs

GET

/api/v1/timetable

Returns master timetable.

---

GET

/api/v1/timetable/live

Returns updated timetable.

---

PATCH

/api/v1/timetable

Updates timetable after recovery.

---

# 9. Dashboard APIs

GET

/api/v1/dashboard

Returns dashboard metrics.

Example

{
  "active_incidents":2,
  "active_agents":5,
  "plans_generated":8,
  "faculty_available":34,
  "rooms_available":27
}

---

# 10. Notification APIs

GET

/api/v1/notifications

Returns notifications.

---

POST

/api/v1/notifications/send

Simulates notifications.

---

# 11. Memory APIs

GET

/api/v1/memory/{incident_id}

Returns shared memory.

---

POST

/api/v1/memory

Stores agent memory.

---

# 12. Analytics APIs

GET

/api/v1/analytics

Returns

Recovery Success

Average Planning Time

Incident Count

Agent Performance

---

# 13. Health Check

GET

/api/v1/health

Response

{
 "status":"healthy"
}

---

# 14. Error Codes

400

Bad Request

401

Unauthorized

404

Not Found

409

Conflict

500

Internal Error

---

# 15. API Execution Flow

Create Incident

↓

Run Coordinator

↓

Run Schedule Agent

↓

Run Faculty Agent

↓

Run Room Agent

↓

Run Recovery Agent

↓

Approve Plan

↓

Execute Plan

↓

Notify Users

↓

Monitor

↓

Replan if Needed

---

# 16. Future APIs

Exam Scheduler

Transport

Events

Hostel

Maintenance

Digital Twin

---

END OF DOCUMENT