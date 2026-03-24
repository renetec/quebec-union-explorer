# Quebec Union Agreement Explorer / Explorateur de conventions collectives

A web application to explore Quebec union collective agreements via AI-powered search. Ask questions, search across agreements, and compare clauses between unions — all in French or English.

## Features

- **AI-powered Q&A**: Ask natural-language questions about any collective agreement and receive answers grounded in the actual document text
- **Cross-union search**: Search a keyword or phrase across all six union workspaces simultaneously and see ranked results from each
- **Side-by-side comparison**: Compare how two different unions handle the same topic (e.g., wages, vacation, overtime) with a single request
- **Workspace browsing**: List all available union workspaces with their descriptions before diving into a specific agreement

## Quick Start (Docker)

```bash
docker-compose up --build
```

Then open http://localhost:3000 in your browser.

The backend API is also directly accessible at http://localhost:8000.

## Development Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at http://localhost:8000. Interactive docs are served at http://localhost:8000/docs.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server will be available at http://localhost:5173 (or the port Vite selects) and proxies `/api/` requests to the backend.

## API Reference

### `GET /health`

Returns the service health status.

**Response**
```json
{ "status": "ok" }
```

---

### `GET /workspaces`

Returns the list of all available union workspaces.

**Response**
```json
[
  {
    "slug": "tuac-500",
    "name": "TUAC 500",
    "description": "Convention collective — Travailleurs unis de l'alimentation et du commerce, section locale 500"
  }
]
```

---

### `POST /search`

Searches one or more workspaces for a keyword or phrase. Pass `null` for `workspaces` to search all of them.

**Request**
```json
{
  "query": "salaire",
  "workspaces": ["tuac-500", "cpe-csn"]
}
```

**Response**
```json
[
  {
    "workspace_slug": "tuac-500",
    "workspace_name": "TUAC 500",
    "excerpt": "Le salaire de base pour un employé à temps plein est de...",
    "score": 0.87
  }
]
```

---

### `POST /ask`

Asks a natural-language question against a single workspace and returns an AI-generated answer.

**Request**
```json
{
  "question": "Quelles sont les heures de travail par semaine?",
  "workspace": "tuac-500"
}
```

**Response**
```json
{
  "workspace_slug": "tuac-500",
  "question": "Quelles sont les heures de travail par semaine?",
  "answer": "Selon la convention collective, la semaine normale de travail est de 40 heures..."
}
```

---

### `POST /compare`

Compares how two workspaces address a given topic and returns a structured side-by-side summary.

**Request**
```json
{
  "topic": "salaire minimum",
  "workspace_a": "tuac-500",
  "workspace_b": "cpe-csn"
}
```

**Response**
```json
{
  "topic": "salaire minimum",
  "workspace_a": {
    "slug": "tuac-500",
    "name": "TUAC 500",
    "summary": "Le salaire minimum prévu est de..."
  },
  "workspace_b": {
    "slug": "cpe-csn",
    "name": "CPE-CSN",
    "summary": "Le salaire minimum prévu est de..."
  }
}
```

---

## Workspaces

| Slug | Name | Description |
|------|------|-------------|
| `tuac-500` | TUAC 500 | Convention collective — Travailleurs unis de l'alimentation et du commerce, section locale 500 |
| `tuac-501` | TUAC 501 | Convention collective — Travailleurs unis de l'alimentation et du commerce, section locale 501 |
| `cpe-csn` | CPE-CSN | Convention collective — Centres de la petite enfance affiliés à la CSN |
| `sepb` | SEPB | Convention collective — Syndicat des employées et employés professionnels-les et de bureau |
| `teamsters-1999` | Teamsters 1999 | Convention collective — Fraternité internationale des Teamsters, section locale 1999 |
| `metallos` | Métallos | Convention collective — Syndicat des Métallos (FTQ) |

## Testing

The end-to-end test suite in `tests/` runs against a live backend. Make sure the backend (and AnythingLLM) is running before executing the tests.

```bash
cd tests
pip install -r requirements.txt
pytest -v
```

To test against a non-default backend URL, set the `BASE_URL` environment variable:

```bash
BASE_URL=http://my-server:8000 pytest -v
```
