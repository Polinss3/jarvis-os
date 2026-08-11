# JARVIS OS

An open-source, provider-neutral foundation for a personal AI assistant control plane. The project currently starts with a dashboard demo and a typed discovery API, then grows through isolated, policy-controlled integrations for desktop, home automation, finance, research, and personal administration.

> Status: foundation prototype. The dashboard demo and control-plane discovery API run separately. Provider adapters, policy enforcement, tools, conversation, persistence, and real integrations are not implemented.

## What works now

- Animated, responsive control-room demo with configurable name, accent, and density persisted in the browser.
- Static sample agent, activity, routing, and permission views. These are visual fixtures, not live system state.
- FastAPI endpoints for runtime configuration, providers, models, and agents.
- WebSocket stream that currently emits a heartbeat only.
- Typed, static examples of per-agent model assignment and cloud/local provider definitions; no model is called.
- Public-repository basics: Apache-2.0 declaration, contribution guide, security policy, CI, tests, and architecture decisions.

The web app does not yet fetch the API or consume its WebSocket. See [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md) for the authoritative implemented/partial/planned status.

## Target architecture

```mermaid
flowchart TD
  UI["Web · voice · mobile"] --> API["Control plane"]
  API --> Policy["Policy engine"]
  Policy --> Supervisor["Agent supervisor"]
  Supervisor --> Gateway["Model gateway"]
  Supervisor --> Tools["Typed tool gateway"]
  Gateway --> Cloud["Cloud providers"]
  Gateway --> Local["Local endpoints"]
  Tools --> Nodes["Desktop · home · finance · apps"]
```

This is the intended boundary, not the current implementation. Models will propose actions; deterministic code must validate and authorize them. Today only the web demo and API discovery/heartbeat portions exist. See [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), and [`docs/SECURITY.md`](docs/SECURITY.md).

## Quick start

Requirements: Python 3.12+, [uv](https://docs.astral.sh/uv/), and a Node.js version compatible with the current lockfile (see `AGENTS.md`; the package metadata mismatch is tracked in `docs/PROJECT_CONTEXT.md`).

```bash
cp .env.example .env
npm ci
npm run dev
```

In a second terminal:

```bash
cd apps/api
uv sync --locked
uv run uvicorn jarvis_api.main:app --reload --port 8000
```

Open `http://localhost:5173`. The web app is currently always in demo mode; start the API to inspect its discovery endpoints and heartbeat independently.

## Model routing

Each agent references a logical route instead of a provider SDK:

```text
supervisor       -> openai:supervisor
research         -> anthropic:research
finance          -> local:private
home             -> local:private
desktop          -> gemini:realtime
```

The included registry is illustrative and does not route requests. Availability and exact model IDs will belong in user configuration, not application logic.

## Repository map

```text
apps/web                 Control-room UI
apps/api                 FastAPI control plane
packages/contracts       Portable configuration schema
docs                     Architecture, security, roadmap, ADRs
.codex                   Shared Codex environment notes
AGENTS.md                 Durable instructions for coding agents
```

## Principles

1. Local-first, cloud-capable.
2. Provider-neutral routing.
3. Read-only before write access.
4. Explicit confirmation for consequential actions.
5. Secrets never enter model context.
6. Every tool call is attributable and auditable.

## Roadmap

The staged roadmap is in [`docs/ROADMAP.md`](docs/ROADMAP.md). The next milestone connects the existing UI and API, reconciles their contracts, and clearly labels demo data before any real provider adapter is added.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Security issues should follow [`SECURITY.md`](SECURITY.md), not public issues.
