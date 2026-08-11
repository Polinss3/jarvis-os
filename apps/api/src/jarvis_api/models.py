from enum import StrEnum
from typing import Literal

from pydantic import BaseModel, Field, HttpUrl


class ProviderKind(StrEnum):
    OPENAI = "openai"
    ANTHROPIC = "anthropic"
    GEMINI = "gemini"
    OPENROUTER = "openrouter"
    OPENAI_COMPATIBLE = "openai-compatible"


class Provider(BaseModel):
    id: str
    label: str
    kind: ProviderKind
    location: Literal["cloud", "local"]
    base_url: HttpUrl | None = None
    enabled: bool = False
    secret_env: str | None = None


class ModelDefinition(BaseModel):
    id: str
    provider_id: str
    model: str
    label: str
    capabilities: set[Literal["text", "vision", "audio", "tools", "reasoning"]]
    context_window: int | None = Field(default=None, ge=1)
    enabled: bool = False


class AgentDefinition(BaseModel):
    id: str
    name: str
    role: str
    model_id: str
    status: Literal["online", "working", "standby", "attention"] = "standby"
    capabilities: list[str] = Field(default_factory=list)
    autonomy: Literal["read", "draft", "confirm", "blocked"] = "read"


class RuntimeConfig(BaseModel):
    name: str
    environment: str
    default_model: str
    policy_mode: Literal["enforced"] = "enforced"


class JarvisEvent(BaseModel):
    id: str
    source: str
    kind: Literal["status", "tool.proposed", "policy.decision", "tool.result"]
    message: str
    level: Literal["info", "success", "warning", "error"] = "info"
