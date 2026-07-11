# CampusFlow AI - PROJECT_CONTEXT.md

> Version: 1.0
> Project Type: AI Agents Hackathon Project
> Duration: 15-Hour MVP
> Status: Architecture Phase

---

# 1. Project Overview

## Project Name

CampusFlow AI

## Product Name

CampusFlow OS – Autonomous Campus Operations Platform

## Short Description

CampusFlow AI is an autonomous multi-agent system that detects academic schedule disruptions, analyzes their impact, generates multiple recovery plans, selects the best plan, executes it, monitors the outcome, and automatically replans when conditions change.

The system is NOT a chatbot.

It is an autonomous operations platform that continuously manages academic scheduling disruptions with minimal human intervention.

---

# 2. Problem Statement

College timetable management is largely manual.

Whenever:

- Faculty becomes absent
- Classroom becomes unavailable
- Laboratory is occupied
- Guest lecture overruns
- Timetable conflict occurs

Staff manually coordinate with HODs, timetable coordinators, and faculty members.

This process is:

- Slow
- Error-prone
- Difficult to scale
- Dependent on human coordination

A single disruption often creates multiple cascading conflicts.

CampusFlow AI automates this recovery process.

---

# 3. Vision

Build an AI-first Campus Operations Platform capable of autonomously managing academic operations instead of acting as a traditional timetable application.

Timetable Recovery is Version 1.

Future versions will manage:

- Exams
- Placement drives
- Events
- Hostels
- Transport
- Labs
- Emergency response
- Maintenance

---

# 4. Hackathon Goal

Create a working MVP demonstrating:

- Autonomous planning
- Tool usage
- Memory
- Decision making
- Replanning

The MVP must satisfy all AI Agent track requirements.

---

# 5. AI Agent Track Requirements

The architecture MUST include:

✓ Planning

✓ Multi-step reasoning

✓ Task decomposition

✓ Tool usage

✓ Memory

✓ Autonomous execution

✓ Decision making

✓ Dynamic replanning

The system MUST NOT behave like:

- a chatbot
- single prompt → single response
- LLM wrapper

---

# 6. Target Users

Primary Users

- College Administrators
- Timetable Coordinators
- HODs

Secondary Users

- Faculty
- Students

---

# 7. Core Features

MVP Features

1. Faculty absence reporting

2. Incident creation

3. AI task planning

4. Schedule conflict detection

5. Faculty replacement search

6. Room availability checking

7. Recovery plan generation

8. Recovery scoring

9. Plan approval

10. Notification simulation

11. Automatic replanning

12. Live Agent Monitor

---

# 8. Multi-Agent Architecture

The system consists of specialized agents.

## Coordinator Agent

Responsibilities

- Receive disruption
- Understand objective
- Break into tasks
- Assign tasks

Outputs

- Recovery workflow

---

## Schedule Agent

Responsibilities

- Identify affected classes
- Detect timetable conflicts

Uses

- Timetable Database

---

## Faculty Agent

Responsibilities

- Find replacement faculty

Checks

- Availability
- Subject eligibility
- Workload

---

## Room Agent

Responsibilities

- Find available rooms

Checks

- Capacity
- Type
- Availability

---

## Recovery Agent

Responsibilities

- Collect outputs
- Generate multiple plans
- Score plans
- Choose best plan

---

## Notification Agent

Responsibilities

Simulate notifications to

- Faculty
- Students
- HOD

---

# 9. System Workflow

Faculty Absent

↓

Incident Created

↓

Coordinator Agent

↓

Schedule Agent

↓

Faculty Agent

↓

Room Agent

↓

Recovery Agent

↓

Plan Scoring

↓

Best Plan

↓

Approval

↓

Execution

↓

Monitoring

↓

Automatic Replanning

---

# 10. Technology Stack

Frontend

- React
- Vite
- Tailwind CSS
- shadcn/ui
- React Flow
- Axios

Backend

- FastAPI
- Python

AI

- Gemini API

Database

- SQLite

ORM

- SQLAlchemy

Deployment

Frontend

- Vercel

Backend

- Render

---

# 11. Project Structure

CampusFlowAI/

docs/

frontend/

backend/

shared/

database/

prompts/

assets/

PROJECT_CONTEXT.md

TASKS.md

README.md

.gitignore

---

# 12. Backend Structure

backend/

app/

api/

agents/

models/

services/

memory/

tools/

core/

main.py

---

# 13. Frontend Structure

frontend/

src/

components/

pages/

hooks/

services/

types/

utils/

---

# 14. Database Tables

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

# 15. AI Memory

Short Term

Current incident

Current plan

Current task

Current agent state

Long Term

Previous recoveries

Successful plans

Faculty preferences

Historical incidents

---

# 16. Decision Engine

The LLM NEVER directly updates the database.

Decision Flow

Gemini

↓

Reasoning

↓

Candidate Plans

↓

Backend Scoring

↓

Execution

Business logic always remains inside Python.

---

# 17. API Philosophy

REST APIs

JSON Responses

Consistent Status Codes

No business logic inside frontend.

Frontend only consumes APIs.

---

# 18. UI Philosophy

Modern

Minimal

Professional

Dark mode friendly

Responsive

Primary Dashboard must display

- Live Incidents
- Agent Status
- Recovery Plans
- Timetable
- Analytics

---

# 19. Coding Standards

Python

PEP8

Type hints

Docstrings

Modular services

React

Functional Components

TypeScript preferred

Reusable components

Tailwind utility classes

---

# 20. AI Prompt Rules

Every AI coding assistant MUST

Read PROJECT_CONTEXT.md first.

Never:

- Rename folders
- Rename APIs
- Rename database tables
- Rename agents

Unless explicitly instructed.

---

# 21. Non-Negotiable Rules

The project is NOT a chatbot.

The project MUST always remain:

Agent-driven

Decision-driven

Memory-aware

Tool-using

Autonomous

No fake AI.

If AI can be replaced by an if-else statement, redesign it.

---

# 22. Development Order

Phase 1

Architecture

Phase 2

Database

Phase 3

Backend APIs

Phase 4

Frontend

Phase 5

AI Agents

Phase 6

Integration

Phase 7

Deployment

---

# 23. Demo Scenario

Faculty reports absence.

↓

System creates incident.

↓

Coordinator starts.

↓

Agents collaborate.

↓

Three recovery plans generated.

↓

Highest scored plan selected.

↓

Admin approves.

↓

Notifications simulated.

↓

Timetable updated.

↓

Faculty rejects.

↓

System automatically replans.

---

# 24. Success Criteria

The project succeeds if judges can clearly observe:

✔ Multi-agent collaboration

✔ Tool usage

✔ Memory

✔ Decision making

✔ Autonomous execution

✔ Dynamic replanning

without the user manually prompting every step.

---

# 25. Future Roadmap

Version 2

Exam Scheduling Agent

Version 3

Placement Agent

Version 4

Transport Agent

Version 5

Hostel Agent

Version 6

Digital Twin Campus

Version 7

Predictive Campus Intelligence

---

# 26. Golden Rule

Every development session must begin by reading this document.

If any generated code conflicts with this document, PROJECT_CONTEXT.md takes precedence.

This document is the single source of truth for the CampusFlow AI project.