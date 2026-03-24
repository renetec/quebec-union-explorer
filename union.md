# Quebec Union Agreement Explorer — Project Plan

## Status

The leader agent has written all source files directly. Once you fix the
`--dangerously-skip-permissions` root restriction, the ClawTeam workers can
take over integration, QA, and any remaining tasks.

---

## What's Already Done (written to /union)

| Path | Description |
|------|-------------|
| `backend/main.py` | FastAPI app — all 4 endpoints |
| `backend/requirements.txt` | fastapi, uvicorn, httpx, python-dotenv |
| `backend/.env.example` | env var template |
| `backend/Dockerfile` | python:3.11-slim image |
| `frontend/package.json` | React 18 + Vite 5 + Tailwind 3 |
| `frontend/vite.config.js` | dev server port 3000, `/api` proxy → backend:8000 |
| `frontend/tailwind.config.js` | scans src/**/*.{js,jsx} |
| `frontend/postcss.config.js` | tailwind + autoprefixer |
| `frontend/index.html` | HTML shell |
| `frontend/src/index.css` | @tailwind directives |
| `frontend/src/main.jsx` | React DOM root |
| `frontend/src/App.jsx` | 4-tab UI (Workspaces / Search / Ask / Compare) |
| `frontend/Dockerfile` | multi-stage: node:20-alpine build → nginx:alpine serve |
| `frontend/nginx.conf` | SPA routing + `/api/` proxy to backend container |
| `docker-compose.yml` | backend + frontend services on app-network |
| `tests/__init__.py` | empty package init |
| `tests/requirements.txt` | pytest, httpx, pytest-asyncio |
| `tests/test_api.py` | 7 end-to-end tests |
| `README.md` | Full project docs |

---

## ClawTeam Setup

Team: `quebec-union`
Tasks on board:
- `c5685a1c` — backend-agent (Build FastAPI backend)
- `ba0de20d` — frontend-agent (Build React frontend)
- `cc0e070e` — integration-agent (Docker + tests + README)

All tasks are currently `pending` — files were written by leader directly.

---

## Next Steps (after fixing --dangerously-skip-permissions)

### Option A: Mark tasks complete and verify manually

```bash
# Mark all tasks done
clawteam task update quebec-union c5685a1c --status completed
clawteam task update quebec-union ba0de20d --status completed
clawteam task update quebec-union cc0e070e --status completed

# Verify backend
cd /union/backend && pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Verify frontend
cd /union/frontend && npm install && npm run dev

# Full stack
cd /union && docker-compose up --build
```

### Option B: Spawn agents to verify + enhance

Once `--dangerously-skip-permissions` works, re-spawn agents:

```bash
# backend-agent: verify it runs, test endpoints against live AnythingLLM
clawteam spawn --team quebec-union --agent-name backend-agent \
  --task "Verify /union/backend runs correctly. cd /union/backend && pip install -r requirements.txt && uvicorn main:app --port 8000 in background, then test each endpoint with curl against http://192.168.0.190:3001. Fix any issues found. Mark task c5685a1c completed."

# frontend-agent: npm install + build, fix any issues
clawteam spawn --team quebec-union --agent-name frontend-agent \
  --task "Verify /union/frontend builds. cd /union/frontend && npm install && npm run build. Fix any issues. Mark task ba0de20d completed."

# integration-agent: run tests, fix docker-compose if needed
clawteam spawn --team quebec-union --agent-name integration-agent \
  --task "Start the full stack with docker-compose up --build in /union. Run tests in /union/tests/. Fix any failures. Mark task cc0e070e completed."
```

---

## Architecture

```
Browser (localhost:3000)
    │
    ├── GET /api/workspaces
    ├── POST /api/search
    ├── POST /api/ask
    └── POST /api/compare
            │
    FastAPI (localhost:8000)
            │
    POST /api/v1/workspace/{slug}/chat
            │
    AnythingLLM (192.168.0.190:3001)
            │
    ┌──────────────────────────────────────┐
    │ tuac-500  tuac-501  cpe-csn  sepb   │
    │ teamsters-1999       metallos        │
    └──────────────────────────────────────┘
```

---

## AnythingLLM API Reference

- Base URL: `http://192.168.0.190:3001`
- API Key: `1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4`
- Chat endpoint: `POST /api/v1/workspace/{slug}/chat`
- Body: `{"message": "your question", "mode": "chat"}`
- Header: `Authorization: Bearer <api_key>`
- Workspaces: `tuac-500`, `tuac-501`, `cpe-csn`, `sepb`, `teamsters-1999`, `metallos`
