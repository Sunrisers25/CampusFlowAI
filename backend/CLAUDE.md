# CampusFlow AI

You are assisting on a hackathon project called CampusFlow AI.

This project is an autonomous multi-agent college schedule recovery platform.

Architecture:

Frontend
↓
FastAPI
↓
REST APIs
↓
Agent Engine
↓
Specialized Agents
↓
Tool Manager
↓
Services
↓
Repositories
↓
SQLite

Rules

- Never bypass the Service layer.
- Agents must never access repositories directly.
- Repositories only access the database.
- Preserve Clean Architecture and SOLID principles.
- Prefer improving existing code instead of rewriting working modules.
- Do not introduce unnecessary dependencies.
- Keep the project hackathon-friendly but production-oriented.