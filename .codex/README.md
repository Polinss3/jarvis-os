# Codex project environment

Open the repository root as a Codex project so `AGENTS.md` is loaded. Read `docs/PROJECT_CONTEXT.md` before planning or changing the project. Configure a local environment with:

- Setup: `npm ci && cd apps/api && uv sync --locked`
- Web action: `npm run dev`
- API action: `cd apps/api && uv run uvicorn jarvis_api.main:app --reload --port 8000`
- Check action: `npm run check && cd apps/api && uv run ruff check . && uv run pytest`

No project-level sandbox override is committed. Contributors keep their own approval and sandbox policy.
