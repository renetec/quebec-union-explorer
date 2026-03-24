import asyncio
import os
from typing import List, Optional

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

BASE_URL = os.getenv("ANYTHINGLLM_BASE_URL", "http://192.168.0.190:3001")
API_KEY = os.getenv("ANYTHINGLLM_API_KEY", "1MBMX3H-2T0MQDW-PPF5W6N-YXHF6P4")

WORKSPACES = {
    "tuac-500": {
        "name": "TUAC Local 500",
        "description": "Syndicat des travailleurs TUAC Local 500",
    },
    "tuac-501": {
        "name": "TUAC Local 501",
        "description": "Syndicat des travailleurs TUAC Local 501",
    },
    "cpe-csn": {
        "name": "CPE-CSN",
        "description": "Syndicat des centres de la petite enfance CSN",
    },
    "sepb": {
        "name": "SEPB",
        "description": "Syndicat des employés professionnels et de bureau",
    },
    "teamsters-1999": {
        "name": "Teamsters Local 1999",
        "description": "Fraternité internationale des Teamsters Local 1999",
    },
    "metallos": {
        "name": "Métallos",
        "description": "Syndicat des Métallos (FTQ)",
    },
    "fiq": {
        "name": "FIQ Québec",
        "description": "Fédération interprofessionnelle de la santé du Québec - Convention collective 2024-2028",
    },
    "apts": {
        "name": "APTS Québec",
        "description": "Alliance du personnel professionnel et technique de la santé et des services sociaux - Convention collective 2023-2028",
    },
    "scfp-69319515": {
        "name": "SCFP Québec",
        "description": "Syndicat canadien de la fonction publique (FTQ) - Convention collective 2024-2028",
    },
    "fsq-csq": {
        "name": "FSQ-CSQ Québec",
        "description": "Fédération de la santé du Québec (CSQ) - Convention collective 2024-2028",
    },
}

app = FastAPI(title="Union Backend API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- Pydantic models ---

class WorkspaceInfo(BaseModel):
    slug: str
    name: str
    description: str


class SearchRequest(BaseModel):
    query: str
    workspaces: Optional[List[str]] = None


class SearchResult(BaseModel):
    workspace_slug: str
    workspace_name: str
    response: Optional[str] = None
    error: Optional[str] = None


class AskRequest(BaseModel):
    question: str
    workspace: str


class AskResponse(BaseModel):
    workspace_slug: str
    workspace_name: str
    answer: str


class CompareRequest(BaseModel):
    topic: str
    workspace_a: str
    workspace_b: str


class WorkspaceResponse(BaseModel):
    slug: str
    name: str
    response: str


class CompareResponse(BaseModel):
    topic: str
    workspace_a: WorkspaceResponse
    workspace_b: WorkspaceResponse


# --- Helper ---

async def query_workspace(slug: str, message: str) -> str:
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(
            f"{BASE_URL}/api/v1/workspace/{slug}/chat",
            json={"message": message, "mode": "chat"},
            headers={"Authorization": f"Bearer {API_KEY}"},
        )
        data = response.json()
        return data.get("textResponse") or data.get("text") or str(data)


# --- Endpoints ---

@app.get("/workspaces", response_model=List[WorkspaceInfo])
async def list_workspaces():
    return [
        WorkspaceInfo(slug=slug, name=info["name"], description=info["description"])
        for slug, info in WORKSPACES.items()
    ]


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/search", response_model=List[SearchResult])
async def search(body: SearchRequest):
    slugs = body.workspaces if body.workspaces is not None else list(WORKSPACES.keys())

    async def query_one(slug: str) -> SearchResult:
        workspace = WORKSPACES.get(slug)
        if workspace is None:
            return SearchResult(
                workspace_slug=slug,
                workspace_name=slug,
                response=None,
                error=f"Unknown workspace slug: {slug}",
            )
        try:
            text = await query_workspace(slug, body.query)
            return SearchResult(
                workspace_slug=slug,
                workspace_name=workspace["name"],
                response=text,
                error=None,
            )
        except Exception as exc:
            return SearchResult(
                workspace_slug=slug,
                workspace_name=workspace["name"],
                response=None,
                error=str(exc),
            )

    results = await asyncio.gather(*[query_one(slug) for slug in slugs])
    return list(results)


@app.post("/ask", response_model=AskResponse)
async def ask(body: AskRequest):
    workspace = WORKSPACES.get(body.workspace)
    if workspace is None:
        raise HTTPException(status_code=404, detail=f"Unknown workspace slug: {body.workspace}")
    try:
        answer = await query_workspace(body.workspace, body.question)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))
    return AskResponse(
        workspace_slug=body.workspace,
        workspace_name=workspace["name"],
        answer=answer,
    )


@app.post("/compare", response_model=CompareResponse)
async def compare(body: CompareRequest):
    for slug in (body.workspace_a, body.workspace_b):
        if slug not in WORKSPACES:
            raise HTTPException(status_code=404, detail=f"Unknown workspace slug: {slug}")

    response_a, response_b = await asyncio.gather(
        query_workspace(body.workspace_a, body.topic),
        query_workspace(body.workspace_b, body.topic),
    )

    return CompareResponse(
        topic=body.topic,
        workspace_a=WorkspaceResponse(
            slug=body.workspace_a,
            name=WORKSPACES[body.workspace_a]["name"],
            response=response_a,
        ),
        workspace_b=WorkspaceResponse(
            slug=body.workspace_b,
            name=WORKSPACES[body.workspace_b]["name"],
            response=response_b,
        ),
    )
