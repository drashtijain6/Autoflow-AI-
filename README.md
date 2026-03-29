# AutoFlow AI

> A multi-agent, self-healing workflow operations platform that detects stalled business processes, reasons about why they are failing, takes corrective action, and records every decision in a live audit trail.

AutoFlow AI is built for teams that are tired of babysitting broken workflows.
Instead of waiting for managers to notice delays, AutoFlow continuously watches workflow steps, flags SLA breaches, analyzes root causes with AI, decides the best recovery action, executes it, and updates the system in real time.

This project combines a polished React command center with a FastAPI backend, MongoDB persistence, WebSocket live updates, and an AI-agent pipeline that simulates autonomous workflow recovery across onboarding, audits, approvals, and operations.

## Prototype Screens

Add your product screenshots inside:

```text
docs/screenshots/
```

Recommended file names:

- `landing.png`
- `dashboard.png`
- `workflow-monitor.png`
- `workflow-builder.png`
- `alerts.png`
- `audit-trail.png`
- `analytics.png`
- `agent-activity.png`

Once you add them, this section will render nicely on GitHub:

### Landing Page

![Landing Page](docs/screenshots/landing.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Workflow Monitor

![Workflow Monitor](docs/screenshots/workflow-monitor.png)

### Workflow Builder

![Workflow Builder](docs/screenshots/workflow-builder.png)

### Alerts & Recovery

![Alerts & Recovery](docs/screenshots/alerts.png)

### Audit Trail

![Audit Trail](docs/screenshots/audit-trail.png)

### Analytics

![Analytics](docs/screenshots/analytics.png)

### Agent Activity

![Agent Activity](docs/screenshots/agent-activity.png)

## Why This Project Stands Out

Most student projects stop at dashboards.
AutoFlow goes further:

- It solves a real operational pain point: stuck tasks, missed approvals, and invisible process failures.
- It has an opinionated product story, not just isolated screens.
- It includes both frontend and backend architecture.
- It uses a multi-agent pipeline instead of a single chatbot wrapper.
- It shows system thinking: monitoring, recovery, analytics, and auditability in one product.
- It is demoable end-to-end with seeded workflow data and live state changes.

If I were evaluating candidates, this is the kind of project that signals product sense, engineering range, and the ability to build beyond CRUD.

## Core Idea

AutoFlow acts like an AI operations team for business workflows.

When a workflow step becomes delayed or missed:

1. `Observer Agent` detects the breach.
2. `Analyzer Agent` explains the likely cause.
3. `Decision Agent` chooses the best action: remind, escalate, or reassign.
4. `Execution Agent` applies the recovery.
5. `Audit Agent` logs the full decision trail.

The result is a system that does not just visualize failure.
It responds to failure.

## Product Highlights

- `Self-healing workflows` with AI-driven recovery actions
- `Multi-agent orchestration` across observation, reasoning, decisioning, execution, and auditing
- `Live workflow monitoring` through WebSockets
- `Audit trail visibility` for every AI-triggered action
- `Operational analytics` for recovery rate, delays, and saved effort
- `Workflow builder` for creating new automations
- `Alert center` for manual intervention when needed
- `Landing page + app shell` that make the project feel like a real SaaS product

## Experience Map

The application is structured like a full product, not a single page demo.

| Route | Purpose |
| --- | --- |
| `/` | Marketing landing page that explains the problem, agents, and value proposition |
| `/dashboard` | Operations command center with KPIs, charts, and priority alerts |
| `/monitor` | Live workflow monitor with simulation trigger and real-time updates |
| `/builder` | Workflow creation interface |
| `/alerts` | Delay and recovery queue with execute and dismiss actions |
| `/audit` | Historical audit log of AI decisions |
| `/analytics` | ROI and health dashboards |
| `/agents` | Agent activity feed and system reasoning visibility |
| `/settings` | Configuration surface for the platform |

## Architecture

```mermaid
flowchart LR
    A[React Frontend] --> B[FastAPI Backend]
    B --> C[MongoDB]
    B --> D[WebSocket Manager]
    B --> E[Agent Event Bus]
    E --> F[Observer Agent]
    E --> G[Analyzer Agent]
    E --> H[Decision Agent]
    E --> I[Execution Agent]
    E --> J[Audit Agent]
    G --> K[LLM Provider]
    H --> K[LLM Provider]
    D --> A
```

## Tech Stack

### Frontend

- `React 18`
- `TypeScript`
- `Vite`
- `Tailwind CSS`
- `Framer Motion`
- `Recharts`
- `React Router`
- `Lucide React`

### Backend

- `FastAPI`
- `Python`
- `Motor` for async MongoDB access
- `WebSockets`
- `Pydantic`
- `python-dotenv`
- `OpenAI-compatible SDK` with configurable provider base URL

### Data + AI

- `MongoDB` for workflow, audit, and activity storage
- `LLM-powered analyzer + decision agents`
- `OpenRouter/OpenAI-compatible API support`

## What Makes The System Interesting

### 1. Multi-Agent Design

This is not a single prompt calling an API.
The backend separates responsibilities into distinct agents:

- `Observer Agent` identifies delayed or failed workflow steps
- `Analyzer Agent` generates a probable reason for the delay
- `Decision Agent` selects an action based on that reason
- `Execution Agent` mutates the workflow state to recover progress
- `Audit Agent` creates traceable system records

That separation makes the project easier to explain, extend, and evaluate.

### 2. Real-Time Feedback Loop

The frontend is not static.
It listens for backend events over WebSockets so workflow updates and agent activity can appear live in the UI.

### 3. Strong Product Framing

A lot of technical projects are hard to pitch.
AutoFlow is easy to understand in one sentence:

> "It is a self-healing workflow platform that detects stalled business operations and fixes them automatically using AI agents."

That clarity matters a lot in interviews, hackathons, and portfolio reviews.

### 4. Auditability

AI systems without accountability feel unsafe.
AutoFlow includes an audit trail so every recovery action can be inspected later.

## Repository Structure

```text
Autoflow/
|-- src/
|   |-- components/
|   |-- data/
|   |-- hooks/
|   |-- lib/
|   |-- pages/
|   `-- styles/
|-- backend/
|   |-- agents/
|   |-- database/
|   |-- routes/
|   |-- services/
|   |-- main.py
|   |-- requirements.txt
|   `-- seed_db.py
|-- package.json
|-- tailwind.config.js
|-- vite.config.ts
`-- README.md
```

## Local Setup

### 1. Clone the project

```bash
git clone <your-repo-url>
cd Autoflow
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Create backend environment

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Configure environment variables

Create `backend/.env`:

```env
MONGO_URI=mongodb://localhost:27017
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://openrouter.ai/api/v1
OPENAI_MODEL=openai/gpt-4o-mini
```

Notes:

- `MONGO_URI` points to your MongoDB instance
- `OPENAI_BASE_URL` can target any OpenAI-compatible provider
- `OPENAI_API_KEY` is required for the analyzer and decision agents

### 5. Seed demo data

From the `backend` folder:

```bash
python seed_db.py
```

### 6. Run the backend

```bash
python main.py
```

Backend runs at:

```text
http://localhost:8000
```

### 7. Run the frontend

From the project root:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Demo Flow

To show the project in the strongest possible way:

1. Open the landing page and explain the business problem.
2. Navigate to the dashboard to show product maturity.
3. Open the workflow monitor.
4. Trigger a demo workflow.
5. Show agent activity updating in real time.
6. Open alerts and audit trail to prove the system is accountable.
7. End on analytics to talk about business impact, not just implementation.

That sequence makes the project feel like a startup-grade product demo.

## API Overview

### Core endpoints

- `GET /api/workflows` returns workflows
- `POST /api/workflows` creates a workflow
- `POST /api/demo/trigger/{wf_id}` triggers the agent recovery pipeline
- `GET /api/alerts` returns delayed-step alerts
- `POST /api/alerts/{workflow_id}/{step_id}/execute` executes a recovery action
- `POST /api/alerts/{workflow_id}/{step_id}/dismiss` resolves an alert
- `GET /api/audit-trail` returns audit events
- `GET /api/agent-activity` returns agent status and logs
- `GET /api/analytics` returns KPI and chart data
- `GET /` health-style backend root endpoint
- `WS /ws` real-time event stream

## Design Decisions

### Why FastAPI?

FastAPI made sense here because the project needs:

- clean REST endpoints
- async-friendly MongoDB access
- WebSocket support
- quick iteration for demo-oriented backend work

### Why a Separate Agent Pipeline?

Because explainability matters.
A pipeline of specialized agents is easier to reason about than one monolithic LLM call, and it mirrors how real autonomous systems are often staged in production.

### Why MongoDB?

Workflow steps, audit logs, and agent activity are naturally document-shaped.
MongoDB keeps the data model flexible while the product is evolving.

## Future Improvements

- add authentication and role-based access control
- support human approval checkpoints before high-risk actions
- add workflow templates for HR, finance, and customer operations
- persist WebSocket event history for replay
- add retry policies and configurable escalation rules
- connect to real notification channels like email, Slack, or Teams
- support drag-and-drop workflow design with dependency graphs
- add test coverage for agent orchestration and API routes

## Interview-Ready Talking Points

If you present this project, focus on these themes:

- `System thinking`: not just UI, but monitoring + recovery + analytics + audit
- `AI architecture`: separate agents with clear responsibilities
- `Business relevance`: solves a visible pain point for operations teams
- `Real-time engineering`: WebSockets create a live product feel
- `Extensibility`: easy to add new agent types, workflows, and recovery policies

## Best Way To Pitch It

Use this short pitch:

> "AutoFlow AI is a self-healing workflow platform I built to reduce operational delays. It monitors workflows in real time, uses AI agents to understand why steps get stuck, automatically executes recovery actions, and logs every decision for auditability."

That pitch is short, sharp, and credible.

## Final Note

AutoFlow AI was built to feel bigger than a demo.
It aims to show product intuition, backend reasoning, frontend polish, and applied AI orchestration in one cohesive system.

If your goal is to stand out in the top 10, this README should help frame the project the right way:
not as "another app," but as a serious systems product with a strong story.
