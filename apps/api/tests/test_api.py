from fastapi.testclient import TestClient

from jarvis_api.main import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_registry_has_independent_agent_routes() -> None:
    agents = client.get("/api/agents").json()
    assert len(agents) >= 4
    assert len({agent["model_id"] for agent in agents}) >= 3


def test_provider_response_never_exposes_secret_values() -> None:
    response = client.get("/api/providers")
    serialized = response.text.lower()
    assert "sk-" not in serialized
    assert "secret_env" in serialized
