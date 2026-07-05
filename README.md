# BusinessAI OS - Enterprise AI Agent Workforce Orchestrator

![BusinessAI OS Dashboard Console](dashboard_preview.png)

BusinessAI OS is a multi-tenant, secure, production-ready SaaS platform that allows startups, SMBs, and enterprises to create, manage, and deploy multiple specialized AI agents working together as a coordinated digital workforce.


---

## 🚀 Key Capabilities

*   **Multi-Agent Collaborative Framework:** Powered by **LangGraph** (Supervisor-Worker topology) and **Celery/Redis** asynchronous routing queues to support sequential and parallel agent workflows with human-in-the-loop checkpoints.
*   **Hierarchical Agent Fleet:** Deploy specialized agent personas (CEO, Sales, Marketing, Support, HR, Finance, Research) running on multiple providers (OpenAI, Anthropic Claude, Google Gemini, DeepSeek).
*   **Multi-Tenant Isolation:** Enforces strict tenant separation at the database layer (PostgreSQL Row-Level Security) and vector space layer (exact-match metadata filters in Qdrant).
*   **Retrieval-Augmented Generation (RAG):** Asynchronous document parsing (PDF, Excel, Word), token splitting with semantic enrichment, and hybrid retrieval search (BM25 + Dense vector cosine similarity) using rerankers.
*   **Visual Workflow Builder Dashboard:** A clean, high-fidelity light-mode control panel to manage agent setups, monitor execution runs, index knowledge bases, toggle integrations, and visualize analytics.

---

## 🛠 Tech Stack

### Frontend
*   **Core:** Next.js (App Router), TypeScript, Tailwind CSS
*   **Interactive Flow:** `@xyflow/react` (React Flow)
*   **Visualizations:** Recharts (SVG wrappers)
*   **Authentication:** Clerk / Auth0 Provider

### Backend API
*   **Framework:** FastAPI, Python 3.11
*   **Database:** PostgreSQL (using Asyncpg driver & SQLAlchemy AsyncSession)
*   **Vector Indexing:** Qdrant Cloud / Pinecone Serverless
*   **Task Queue:** Redis (Broker) & Celery (Asynchronous Workers)
*   **Orchestrator:** LangGraph & LangChain

---

## 📂 Project Structure

```
businessai-os/
├── backend/                       # FASTAPI Python Backend
│   ├── app/
│   │   ├── api/                   # REST Routes & WebSockets
│   │   │   ├── v1/
│   │   │   │   ├── agents.py      # Agent CRUD
│   │   │   │   ├── workflows.py   # Visual DAG storage & runs
│   │   │   │   └── knowledge.py   # RAG upload and search
│   │   │   └── router.py          # Unified router
│   │   ├── core/                  # Core configurations
│   │   │   ├── config.py          # Pydantic Settings
│   │   │   └── database.py        # SQLAlchemy AsyncSession
│   │   ├── db/                    # DB Models
│   │   │   └── models.py          # PostgreSQL tables DDL
│   │   ├── schemas/               # Pydantic schemas (DTO)
│   │   │   ├── agent.py
│   │   │   └── workflow.py
│   │   ├── services/              # External services
│   │   │   └── rag/
│   │   │       └── pipeline.py    # Qdrant client & embeddings
│   │   └── main.py                # FastAPI entrypoint
│   └── pyproject.toml             # Python Poetry dependencies
│
├── frontend/                      # NEXT.JS Web Application
│   ├── src/
│   │   ├── app/                   # App Router Pages
│   │   │   ├── layout.tsx         # HTML headers & Font Loader
│   │   │   └── page.tsx           # Multi-page interactive console
│   │   └── styles/
│   │       └── globals.css        # Glassmorphism & backdrop styles
│   ├── postcss.config.js          # PostCSS style compilers
│   ├── tailwind.config.js         # Theme & animations
│   ├── .babelrc                   # Babel fallback config
│   └── package.json               # Node packages
│
└── README.md                      # Project documentation
```

---

## ⚙ Setup & Installation

### Prerequisite Services
Ensure you have active local or cloud connections for:
1.  PostgreSQL Database
2.  Redis Queue Server
3.  Qdrant Vector DB Instance

### 1. Backend Service Configuration
Navigate into the backend workspace:
```bash
cd backend
```

Create a `.env` file referencing your keys:
```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_SERVER=localhost
POSTGRES_DB=businessai
REDIS_URL=redis://localhost:6379/0
QDRANT_URL=http://localhost:6333
OPENAI_API_KEY=sk-...
```

Install dependencies and start the API server:
```bash
pip install poetry
poetry install
poetry run uvicorn app.main:app --host 0.0.5.0 --port 8000 --reload
```
Access the REST endpoints interactive documentation at `http://localhost:8000/docs`.

### 2. Frontend Dashboard Setup
Navigate into the frontend workspace:
```bash
cd frontend
```

Install packages and compile:
```bash
npm install
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to interact with the Dashboard Console.

---

## 🔒 Security & Tenant Separation
*   **Row-Level Security (RLS):** Every PostgreSQL query injects the dynamic tenant session variables (`app.current_org_id`) to isolate data.
*   **Vector Filters:** All vectors stored in Qdrant carry an `organization_id` payload. Searches enforce matching filter criteria, preventing cross-tenant vector space leakage.
