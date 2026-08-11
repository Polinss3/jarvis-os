import asyncio
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from datetime import UTC, datetime
from uuid import uuid4

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from jarvis_api.config import get_settings
from jarvis_api.models import AgentDefinition, JarvisEvent, ModelDefinition, Provider, RuntimeConfig
from jarvis_api.registry import AGENTS, MODELS, PROVIDERS


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    yield


settings = get_settings()
app = FastAPI(title="JARVIS OS API", version="0.1.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "time": datetime.now(UTC).isoformat()}


@app.get("/api/config", response_model=RuntimeConfig)
async def runtime_config() -> RuntimeConfig:
    return RuntimeConfig(
        name=settings.assistant_name,
        environment=settings.environment,
        default_model=settings.default_model,
    )


@app.get("/api/providers", response_model=list[Provider])
async def list_providers() -> list[Provider]:
    return PROVIDERS


@app.get("/api/models", response_model=list[ModelDefinition])
async def list_models() -> list[ModelDefinition]:
    return MODELS


@app.get("/api/agents", response_model=list[AgentDefinition])
async def list_agents() -> list[AgentDefinition]:
    return AGENTS


@app.websocket("/ws/events")
async def event_stream(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
        while True:
            event = JarvisEvent(
                id=str(uuid4()),
                source="core",
                kind="status",
                message="Control plane heartbeat",
                level="success",
            )
            await websocket.send_json(event.model_dump())
            await asyncio.sleep(5)
    except WebSocketDisconnect:
        return
