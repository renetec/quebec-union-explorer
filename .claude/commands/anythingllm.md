# AnythingLLM — Connection & Query Reference

You have direct access to a running AnythingLLM instance. Use `curl` or `httpx` to interact with it.

## Connection details

| | |
|---|---|
| Base URL | `http://192.168.0.190:3001` |
| API Key | `1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4` |
| Auth header | `Authorization: Bearer 1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4` |

## Workspaces

| Slug | Name |
|------|------|
| `tuac-500` | TUAC Local 500 |
| `tuac-501` | TUAC Local 501 |
| `cpe-csn` | CPE-CSN |
| `sepb` | SEPB |
| `teamsters-1999` | Teamsters Local 1999 |
| `metallos` | Métallos |

## Key endpoints

### List workspaces
```bash
curl -s http://192.168.0.190:3001/api/v1/workspaces \
  -H "Authorization: Bearer 1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4" | python3 -m json.tool
```

### Chat with a workspace
```bash
curl -s -X POST http://192.168.0.190:3001/api/v1/workspace/{slug}/chat \
  -H "Authorization: Bearer 1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4" \
  -H "Content-Type: application/json" \
  -d '{"message": "YOUR QUESTION HERE", "mode": "chat"}' | python3 -m json.tool
```
Response field: `.textResponse`

### Upload a document to a workspace
```bash
# 1. Upload file to AnythingLLM storage
curl -s -X POST http://192.168.0.190:3001/api/v1/document/upload \
  -H "Authorization: Bearer 1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4" \
  -F "file=@/path/to/file.pdf"

# 2. Embed it into a workspace (use the docPath from step 1)
curl -s -X POST http://192.168.0.190:3001/api/v1/workspace/{slug}/update-embeddings \
  -H "Authorization: Bearer 1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4" \
  -H "Content-Type: application/json" \
  -d '{"adds": ["custom-documents/your-file.pdf"], "deletes": []}'
```

### Python snippet
```python
import httpx

BASE = "http://192.168.0.190:3001"
KEY  = "1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4"
HEADERS = {"Authorization": f"Bearer {KEY}"}

def ask(slug: str, question: str) -> str:
    r = httpx.post(f"{BASE}/api/v1/workspace/{slug}/chat",
                   json={"message": question, "mode": "chat"},
                   headers=HEADERS, timeout=60)
    return r.json().get("textResponse", "")
```

## Local backend (FastAPI proxy)

The `/union` project exposes a FastAPI proxy on port 8000:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/workspaces` | GET | List workspaces |
| `/ask` | POST `{question, workspace}` | Ask one workspace |
| `/search` | POST `{query, workspaces?}` | Search across many |
| `/compare` | POST `{topic, workspace_a, workspace_b}` | Side-by-side compare |

Start it with:
```bash
cd /union/backend && uvicorn main:app --host 0.0.0.0 --port 8000
```

Now proceed with the user's request using the above details.
