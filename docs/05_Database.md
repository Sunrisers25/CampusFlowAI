# CampusFlow AI
# Database Design Document

Version: 1.0
Status: Approved

---

# 1. Database Overview

CampusFlow AI uses SQLite for the MVP to ensure fast local development and easy deployment.

The database stores:

- Academic resources
- Timetable information
- AI incidents
- Recovery plans
- Agent memory
- Notifications
- Audit logs

Future versions can migrate to PostgreSQL without changing business logic.

---

# 2. Database Design Principles

The database follows these principles:

- Normalized schema
- UUID-based primary keys
- Soft-delete ready
- Audit friendly
- Agent-readable
- Easy migration to PostgreSQL

---

# 3. Entity Relationship Overview

Department
      │
      ├────────────┐
      │            │
      ▼            ▼
Faculty        Subject
      │            │
      └──────┬─────┘
             ▼
        Timetable
             │
             ▼
          Incident
             │
             ▼
       Recovery Plan
             │
             ▼
      Notification

Shared Memory is linked to Incidents.

---

# 4. Table: departments

Purpose

Stores all academic departments.

Columns

department_id (PK)

department_name

department_code

hod_name

created_at

updated_at

---

# 5. Table: faculty

Purpose

Stores faculty information.

Columns

faculty_id (PK)

faculty_name

email

department_id (FK)

designation

subjects_handled

availability_status

daily_workload

max_workload

phone

created_at

updated_at

---

# 6. Table: subjects

Purpose

Stores academic subjects.

Columns

subject_id

subject_name

subject_code

department_id

semester

credits

---

# 7. Table: rooms

Purpose

Stores classroom and laboratory information.

Columns

room_id

room_number

building

room_type

capacity

availability_status

created_at

updated_at

Room Types

Classroom

Computer Lab

Electronics Lab

Seminar Hall

Auditorium

---

# 8. Table: timetable

Purpose

Stores the master timetable.

Columns

timetable_id

department_id

semester

section

subject_id

faculty_id

room_id

day

start_time

end_time

status

---

# 9. Table: incidents

Purpose

Stores disruption events.

Columns

incident_id

incident_type

reported_by

faculty_id

room_id

description

priority

status

created_at

resolved_at

Possible Incident Types

Faculty Absent

Room Unavailable

Lab Closed

Schedule Conflict

Emergency

---

# 10. Table: recovery_plans

Purpose

Stores AI generated recovery plans.

Columns

plan_id

incident_id

plan_name

replacement_faculty

replacement_room

score

reasoning

status

created_at

Possible Status

Pending

Approved

Rejected

Executed

Expired

---

# 11. Table: notifications

Purpose

Stores notification history.

Columns

notification_id

recipient_type

recipient_id

message

status

sent_at

For MVP

Notifications are simulated.

---

# 12. Table: agent_memory

Purpose

Stores shared memory used by AI agents.

Columns

memory_id

incident_id

agent_name

memory_type

memory_key

memory_value

timestamp

Memory Types

Short Term

Long Term

Decision

Observation

---

# 13. Table: agent_logs

Purpose

Stores every AI action.

Columns

log_id

incident_id

agent_name

action

execution_time

status

message

timestamp

Useful for demo replay.

---

# 14. Relationships

Department

↓

Faculty

↓

Timetable

↓

Incident

↓

Recovery Plan

↓

Notification

Incident

↓

Agent Memory

Incident

↓

Agent Logs

---

# 15. Indexes

Index

faculty availability

room availability

incident status

plan score

timetable day

department

Indexes improve recovery speed.

---

# 16. Sample Incident Flow

Faculty A absent

↓

Incident created

↓

Recovery plans stored

↓

Agent memory updated

↓

Notifications generated

↓

Logs recorded

↓

Timetable updated

---

# 17. Future Tables

attendance

exam_schedule

transport

hostels

events

placements

energy_usage

maintenance

These modules will plug into the same architecture.

---

# 18. Migration Strategy

Current

SQLite

↓

Future

PostgreSQL

↓

Redis Cache

↓

Vector Database

↓

Distributed Storage

No business logic changes required.

---

# 19. Database Rules

- Never delete historical incidents.
- Always keep audit logs.
- Recovery plans are immutable after execution.
- Agent logs are append-only.
- Every incident must have at least one recovery plan.
- Every recovery plan must reference one incident.

---

# 20. Conclusion

The database is designed to support autonomous AI workflows, shared memory, recovery planning, and future scalability while remaining lightweight enough for a hackathon MVP.