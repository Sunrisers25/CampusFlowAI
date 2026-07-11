# CampusFlow AI
# Product Requirements Document (PRD)

Version: 1.0
Project: CampusFlow AI
Document Type: Product Requirements Document
Status: Approved for MVP Development

---

# 1. Product Summary

CampusFlow AI is an autonomous multi-agent campus operations platform that detects academic disruptions, plans recovery strategies, selects the optimal recovery plan, executes it, and continuously monitors the operational state for replanning.

The MVP focuses on timetable disruption recovery.

This project is built specifically for the AI Agents track and satisfies the following mandatory capabilities:

- Planning
- Decision Making
- Tool Usage
- Memory
- Autonomous Execution
- Dynamic Replanning

---

# 2. Product Goals

The system should:

✓ Detect schedule disruptions

✓ Automatically analyze impact

✓ Generate multiple recovery plans

✓ Select the best recovery strategy

✓ Execute approved plans

✓ Update timetable

✓ Monitor execution

✓ Replan automatically when required

---

# 3. User Roles

## Administrator

Responsibilities

- Report disruptions
- View AI recommendations
- Approve recovery plan
- Reject recovery plan
- View live dashboard

---

## HOD

Responsibilities

- Monitor department schedule
- Approve faculty substitutions

---

## Faculty

Responsibilities

- Receive replacement requests
- Accept or reject assignments

---

## Student

Responsibilities

- Receive updated timetable

---

# 4. Functional Requirements

## FR-01

Incident Management

The system shall allow administrators to report disruptions.

Possible disruptions:

- Faculty absent
- Room unavailable
- Lab unavailable
- Schedule conflict

Input

Faculty ID

Date

Time

Reason

Output

Incident Created

---

## FR-02

Coordinator Agent

The Coordinator Agent shall

- Understand disruption
- Create recovery objective
- Break objective into tasks
- Assign tasks

Output

Recovery Workflow

---

## FR-03

Schedule Agent

The Schedule Agent shall

Retrieve

- affected classes

Check

- clashes
- dependencies

Output

Affected Schedule

---

## FR-04

Faculty Agent

The Faculty Agent shall

Retrieve

Faculty Database

Check

- availability
- workload
- eligibility

Output

Candidate Faculty List

---

## FR-05

Room Agent

The Room Agent shall

Retrieve

Room Database

Check

- availability
- capacity
- room type

Output

Available Rooms

---

## FR-06

Recovery Agent

The Recovery Agent shall

Collect

Schedule

Faculty

Room

Generate

Minimum 3 plans

Example

Plan A

Plan B

Plan C

Score every plan.

Select best plan.

---

## FR-07

Notification Agent

The Notification Agent shall

Notify

Faculty

Students

HOD

(Admin notifications are simulated for MVP.)

---

## FR-08

Monitoring

The system shall continuously monitor

Faculty acceptance

Room availability

Plan validity

If any condition changes,

start replanning automatically.

---

# 5. Non Functional Requirements

Response Time

Less than 5 seconds

Availability

99%

Modular Design

Required

Scalable

Required

Responsive UI

Required

Reusable Components

Required

---

# 6. User Stories

### Administrator

"As an administrator, I want to report faculty absence so that AI generates a replacement plan."

---

### Faculty

"As a faculty member, I want to receive replacement requests automatically."

---

### Student

"As a student, I want updated schedules immediately."

---

### HOD

"As HOD, I want AI to recommend the best recovery plan."

---

# 7. Acceptance Criteria

Faculty absence creates incident.

Coordinator starts automatically.

Agents execute sequentially.

Recovery plan generated.

Recovery plan scored.

Admin approves.

Timetable updated.

Notifications simulated.

If faculty rejects,

AI replans automatically.

---

# 8. Edge Cases

Faculty unavailable

↓

Find next candidate

--------------------

No room available

↓

Suggest online mode

--------------------

Multiple faculty absent

↓

Prioritize based on urgency

--------------------

All plans fail

↓

Escalate to Administrator

--------------------

Faculty rejects replacement

↓

Automatic replanning

---

# 9. Database Dependencies

faculty

subjects

departments

rooms

timetable

incidents

plans

notifications

memory

---

# 10. APIs Required

POST /report-incident

GET /incidents

GET /dashboard

POST /run-agent

GET /agent-status

POST /approve-plan

POST /reject-plan

GET /plans

GET /timetable

GET /faculty

GET /rooms

---

# 11. AI Tools

Tool

Faculty Tool

Purpose

Retrieve available faculty

---------------------

Tool

Timetable Tool

Purpose

Retrieve current timetable

---------------------

Tool

Room Tool

Purpose

Retrieve room availability

---------------------

Tool

Notification Tool

Purpose

Send simulated notifications

---

# 12. AI Memory

Short Term Memory

Current Incident

Current Tasks

Current Plan

Agent State

Long Term Memory

Historical Incidents

Previous Recoveries

Successful Plans

Faculty Preferences

---

# 13. Recovery Plan Scoring

Criteria

Faculty Match

30

Department Match

20

Room Suitability

15

Student Impact

20

Conflict Score

15

Total

100

Highest score wins.

---

# 14. Dashboard Requirements

Dashboard must display

Active Incidents

Agent Status

Recovery Plans

Faculty Availability

Room Availability

Current Timetable

Recovery Statistics

---

# 15. Success Metrics

Reduce manual scheduling effort

Reduce recovery time

Generate multiple plans

Demonstrate autonomous execution

Demonstrate replanning

Meet AI Agent evaluation requirements

---

# 16. Future Enhancements

Predictive faculty absence

Exam scheduling

Digital Twin Campus

Transport Agent

Hostel Agent

Placement Agent

Maintenance Agent

Energy Optimization

Voice Assistant

Calendar Integration

---

# 17. MVP Completion Checklist

✓ Incident Management

✓ Coordinator Agent

✓ Schedule Agent

✓ Faculty Agent

✓ Room Agent

✓ Recovery Agent

✓ Notification Agent

✓ Dashboard

✓ Live Agent Status

✓ Timetable

✓ Automatic Replanning

---

END OF DOCUMENT