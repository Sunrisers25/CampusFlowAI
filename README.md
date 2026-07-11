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

### Multi-Agent Workflow
```mermaid
graph TD
    %% Define styles
    classDef user fill:#61DAFB,stroke:#333,stroke-width:2px,color:#000
    classDef api fill:#009688,stroke:#333,stroke-width:2px,color:#fff
    classDef engine fill:#3b82f6,stroke:#333,stroke-width:2px,color:#fff
    classDef agent fill:#f59e0b,stroke:#333,stroke-width:2px,color:#000
    classDef intelligence fill:#10b981,stroke:#333,stroke-width:2px,color:#fff
    classDef db fill:#64748b,stroke:#333,stroke-width:2px,color:#fff

    %% Components
    U((User / Admin)):::user
    API[FastAPI Backend]:::api
    WE{Workflow Engine}:::engine
    
    subgraph Multi-Agent System
        CA[Coordinator Agent]:::agent
        SA[Schedule Agent]:::agent
        FA[Faculty Agent]:::agent
        RA[Resource Agent]:::agent
        RecA[Recovery Agent]:::agent
    end
    
    Gemini[(Google Gemini AI)]:::intelligence
    DB[(SQLite DB)]:::db

    %% Connections
    U -->|Report Incident| API
    API --> WE
    WE --> CA
    
    %% Agent Execution Pipeline
    CA -->|Initialize Context| SA
    SA -->|Find Affected Classes| FA
    FA -->|Rank Replacements| RA
    RA -->|Check Room Availability| RecA
    RecA -->|Formulate Plan| WE
    
    %% External calls
    RecA -.->|Ask for Explainability| Gemini
    API <-->|Read/Write| DB
    
    WE -->|Return Plan| API
    API -->|Notify| U
```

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
