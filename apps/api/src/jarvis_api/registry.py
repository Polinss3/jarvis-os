from jarvis_api.models import AgentDefinition, ModelDefinition, Provider, ProviderKind

PROVIDERS = [
    Provider(
        id="openai",
        label="OpenAI",
        kind=ProviderKind.OPENAI,
        location="cloud",
        secret_env="OPENAI_API_KEY",
    ),
    Provider(
        id="anthropic",
        label="Anthropic",
        kind=ProviderKind.ANTHROPIC,
        location="cloud",
        secret_env="ANTHROPIC_API_KEY",
    ),
    Provider(
        id="gemini",
        label="Google Gemini",
        kind=ProviderKind.GEMINI,
        location="cloud",
        secret_env="GEMINI_API_KEY",
    ),
    Provider(
        id="openrouter",
        label="OpenRouter",
        kind=ProviderKind.OPENROUTER,
        location="cloud",
        secret_env="OPENROUTER_API_KEY",
    ),
    Provider(
        id="local",
        label="Local endpoint",
        kind=ProviderKind.OPENAI_COMPATIBLE,
        location="local",
        base_url="http://localhost:11434/v1",
        enabled=True,
    ),
]

MODELS = [
    ModelDefinition(
        id="openai:supervisor",
        provider_id="openai",
        model="configure-me",
        label="OpenAI supervisor",
        capabilities={"text", "vision", "tools", "reasoning"},
    ),
    ModelDefinition(
        id="anthropic:research",
        provider_id="anthropic",
        model="configure-me",
        label="Anthropic research",
        capabilities={"text", "vision", "tools", "reasoning"},
    ),
    ModelDefinition(
        id="gemini:realtime",
        provider_id="gemini",
        model="configure-me",
        label="Gemini realtime",
        capabilities={"text", "vision", "audio", "tools"},
    ),
    ModelDefinition(
        id="local:private",
        provider_id="local",
        model="qwen3",
        label="Local private model",
        capabilities={"text", "tools"},
        enabled=True,
    ),
]

AGENTS = [
    AgentDefinition(
        id="supervisor",
        name="Supervisor",
        role="Planning and delegation",
        model_id="openai:supervisor",
        status="working",
        capabilities=["delegate", "summarize"],
        autonomy="draft",
    ),
    AgentDefinition(
        id="research",
        name="Research",
        role="Web and document analysis",
        model_id="anthropic:research",
        status="online",
        capabilities=["web.read", "documents.read"],
        autonomy="read",
    ),
    AgentDefinition(
        id="finance",
        name="Finance",
        role="Read-only financial analysis",
        model_id="local:private",
        capabilities=["finance.read", "analysis"],
        autonomy="read",
    ),
    AgentDefinition(
        id="home",
        name="Home",
        role="Home Assistant integration",
        model_id="local:private",
        status="online",
        capabilities=["home.read", "home.control"],
        autonomy="confirm",
    ),
    AgentDefinition(
        id="desktop",
        name="Desktop",
        role="Computer control",
        model_id="gemini:realtime",
        status="attention",
        capabilities=["desktop.read", "desktop.control"],
        autonomy="confirm",
    ),
    AgentDefinition(
        id="developer",
        name="Developer",
        role="Code and infrastructure",
        model_id="openai:supervisor",
        status="working",
        capabilities=["repo.read", "repo.write", "shell"],
        autonomy="confirm",
    ),
]
