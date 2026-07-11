# CampusFlow AI

![CampusFlow AI](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18-61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688)

CampusFlow AI is an autonomous Operations Center designed exclusively for university campuses. It utilizes a deterministic Multi-Agent System (MAS) powered by Google Gemini to automatically resolve scheduling conflicts, classroom closures, and faculty absences in milliseconds.

## Features
- **Deterministic Multi-Agent Engine**: A sophisticated pipeline of specialized agents (Coordinator, Schedule, Faculty, Resource, Recovery) that mathematically calculates the optimal recovery plan.
- **Gemini AI Explainability**: An intelligence layer that observes deterministic operations and generates human-readable reasoning and confidence scores for operations staff.
- **Real-Time Analytics Dashboard**: Monitor active workflows, available resources, and recovery success rates on a beautiful, enterprise-grade React dashboard.
- **Presentation Demo Mode**: A comprehensive frontend simulation engine allowing 1-click end-to-end demonstrations for hackathons without touching backend state.

## Architecture
The system employs a strict separation of execution and intelligence:
1. **Execution Layer (Deterministic)**: FastAPI backend powered by Pydantic models. Hardcoded state machines calculate schedules and rank replacement faculty using load-balancing math.
2. **Intelligence Layer (Google Gemini)**: Analyzes the Execution Layer's outputs to formulate natural language summaries, risk assessments, and justifications.

## Technology Stack
- **Frontend**: React, TypeScript, Vite, TailwindCSS, shadcn/ui, Recharts, React Flow
- **Backend**: Python, FastAPI, Uvicorn, Google Gemini SDK (`google-genai`)
- **Architecture**: Modular Agent Engine, Context Memory Manager

## Installation & Running Locally

### Backend Setup
1. Navigate to `/backend`
2. Create virtual environment: `python -m venv venv`
3. Activate it: `source venv/bin/activate` (Mac/Linux) or `venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Create a `.env` file and add your `GEMINI_API_KEY=your_key`
6. Run the server: `uvicorn app.main:app --reload` (Runs on port 8000)

### Frontend Setup
1. Navigate to `/frontend`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev` (Runs on port 5173)

## Future Scope
- Integration with live University ERP systems via Webhooks.
- Fine-tuning a local LLM for full air-gapped security compliance.
- Student-facing mobile application for instant notifications.

## Contributors
Built for HackTheMatrix Hackathon 2026.
