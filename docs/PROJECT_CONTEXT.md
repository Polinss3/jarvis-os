# JARVIS OS project context

This is the primary living context for contributors and coding agents. Read it before planning or changing the project, then verify the relevant statements against code. Update it in the same task whenever architecture, scope, security, contracts, important dependencies, commands, integration status, or roadmap state changes.

Status vocabulary is strict:

- **Implementado**: present in code and usable within the stated limits.
- **En desarrollo**: partial implementation exists, but the exit criterion is not met.
- **Planificado**: design intent only; do not expose it as working functionality.
- **Descartado**: intentionally outside the design.

## Vision and objectives

JARVIS OS aims to become a modular, secure, highly personalizable personal AI assistant that coordinates bounded specialist agents and performs user-authorized digital work. It is local-first and cloud-capable, provider-neutral, open source under the intended Apache-2.0 license, and designed for web, desktop, and mobile surfaces over time.

The project may take conceptual inspiration from MARK L and MARK XXXIX-OR, but it is not a fork and must not copy their code or interface. JARVIS OS needs its own architecture, design language, and identity.

Long-term objectives include text and voice conversation, real-time task and agent observability, independent model routing per agent, structured memory, safe desktop/browser and Home Assistant control, personal administration, read-only financial analysis, durable automation, MCP/tool extensibility, and user-controlled appearance, permissions, autonomy, language, voice, and personality.

## Current scope

The repository is an **M0 foundation prototype**, not a functioning AI assistant. It contains two runnable but currently disconnected surfaces:

1. a responsive React control-room demonstration populated by hard-coded sample telemetry; and
2. a FastAPI discovery service populated by an in-memory static registry, plus a heartbeat-only WebSocket.

There is no model inference, conversation runtime, supervisor, policy evaluator, tool execution, persistence, authentication, approval workflow, or real third-party integration. UI labels such as `POLICY ENFORCED`, online agents, model health, event counts, approvals, and Home Assistant entities are demonstrative data, not runtime truth.

## Functions and integration status

### Implementado

| Area | Actual behavior |
| --- | --- |
| Web UI | Responsive React/Vite dashboard with animated core, six sample agent cards, sample event/routing/permission panels, visual tab selection, and reduced-motion/mobile styles. |
| Personalization | Assistant name, accent color, and compact density stored in browser `localStorage`. |
| API | `GET /health`, `/api/config`, `/api/providers`, `/api/models`, and `/api/agents`, with typed Pydantic response models. |
| WebSocket | `/ws/events` accepts a connection and sends a generated control-plane heartbeat every five seconds. It carries no task or tool activity. |
| Registry | Static Python definitions for five provider types, four placeholder model routes, and six illustrative agent profiles. No provider calls are made. |
| Portable contract | A JSON Schema for assistant theme, providers, models, and agents exists at `packages/contracts/jarvis.config.schema.json`; runtime code does not load or validate against it. |
| Delivery baseline | npm and uv lockfiles, Dockerfiles, Compose topology, GitHub Actions CI, Apache-2.0 declaration, contributor guidance, threat-model documentation, and two accepted ADRs. |
| Tests | One frontend render test and three API discovery/security-shape tests. Ruff, ESLint, Vitest, TypeScript/Vite build, and pytest are configured. |

### En desarrollo

| Area | Current gap |
| --- | --- |
| Foundation coherence | The UI and API are separately runnable, but the UI imports `apps/web/src/data.ts` and never fetches API data or opens the WebSocket. |
| Shared contracts | JSON Schema, Pydantic models, and frontend TypeScript types overlap but differ and have no generation or conformance tests. |
| Accurate product presentation | Documentation now marks mock behavior explicitly; the UI itself still presents sample telemetry without a demo indicator. |

### Planificado

All model adapters (OpenAI, Anthropic, Gemini, OpenRouter, OpenAI-compatible local servers, Ollama, LM Studio, llama.cpp, and vLLM), dynamic routing, conversation, real agents/subagents, policy evaluation, approvals, audit storage, secrets management, databases, durable jobs, memory, voice, browser/desktop control, Home Assistant, email, calendar, documents, finance, crypto, MCP tools, Tailscale nodes, LangGraph, Temporal, and native desktop/mobile apps are **Planificado**. Listed provider names and model routes are configuration examples only.

No decision to adopt LiteLLM, LangGraph, Temporal, PostgreSQL, a vector database, Tailscale, or a production secret manager has been implemented. Add one only after a concrete need and documented tradeoff.

### Descartado

- An unrestricted autonomous shell or prompt-created agents with new permissions.
- Model output acting as authorization.
- Giving raw credentials, recovery phrases, or private keys to a model.
- Autonomous custody, withdrawals, or transaction signing.
- Coordinate-based screen automation as a primary integration mechanism.
- Copying MARK L or MARK XXXIX-OR code or interface design.

### Integration matrix

| Integration or boundary | Status | Evidence and limit |
| --- | --- | --- |
| Web ↔ API | En desarrollo | Vite/nginx proxies and API endpoints exist; React makes no request. |
| Real-time events | En desarrollo | Server heartbeat exists; the web has no WebSocket client and there are no real task events. |
| OpenAI, Anthropic, Gemini, OpenRouter | Planificado | Static provider/model entries and secret environment-variable names only; no adapters or network calls. |
| OpenAI-compatible local models, Ollama, LM Studio, llama.cpp, vLLM | Planificado | One illustrative local endpoint/model entry only; no discovery, health check, or inference. |
| Agent supervisor and subagents | Planificado | Static agent display/definitions only; no execution or delegation runtime. |
| Policy, approvals, and audit | Planificado | Security contract and UI fixtures only; no evaluator, approval state, or event store. |
| Tools and MCP | Planificado | No tool contract, MCP client/server, policy gateway, or executor. |
| Persistence, memory, and durable jobs | Planificado | No database, storage, scheduler, workflow engine, or memory index. |
| Voice | Planificado | The core button toggles a visual `LISTENING` state only; no microphone or audio code. |
| Browser and desktop control | Planificado | Illustrative agent cards only; no control node, sandbox, or automation library. |
| Home Assistant | Planificado | Illustrative agent/card text only; no API client or entity discovery. |
| Email, calendar, and documents | Planificado | No integration or tool implementation. |
| Finance and crypto | Planificado | Illustrative read-only agent profile only; no accounts, data source, wallet, or broker code. |
| Tailscale/local nodes | Planificado | Architecture option only; no dependency or pairing protocol. |
| Docker and CI | Implementado | Two Dockerfiles, local Compose routing, and separate locked GitHub Actions jobs exist. |

## Architecture vigente

```text
Browser
  └─ React/Vite demo ── hard-coded TypeScript data + localStorage branding

HTTP/WebSocket client (manual today)
  └─ FastAPI app
       ├─ environment-backed non-secret runtime settings
       ├─ static Python provider/model/agent lists
       └─ generated heartbeat stream
```

Vite and nginx contain `/api` and `/ws` proxy configuration, but application code does not use those routes. Docker Compose starts the two services and nginx can proxy to the API. No database or external service is part of the current runtime.

The six-layer design in `docs/ARCHITECTURE.md`—experience, control plane, deterministic policy, supervisor, model gateway, and typed tool gateway—is the **target architecture**. Only portions of the experience and control-plane discovery layers exist.

## Repository structure

| Path | Purpose |
| --- | --- |
| `apps/web` | React 19, TypeScript, Vite, Vitest, and ESLint control-room demo. |
| `apps/api` | Python package with FastAPI app, Pydantic models, static registry, and pytest tests. |
| `packages/contracts` | Provider/agent configuration JSON Schema; currently not wired to either app. |
| `docs/adr` | Accepted architectural decisions. |
| `docs` | Architecture, security model, roadmap, and this living context. |
| `.github/workflows/ci.yml` | Separate locked web and API verification jobs. |
| `docker-compose.yml` | Local two-container topology for nginx web and FastAPI API. |
| `.codex` and `AGENTS.md` | Durable contributor-agent operating guidance. |

## Technical decisions and reasons

- **Control plane, not autonomous shell**: model proposals cannot grant authority; deterministic code must validate, decide, and audit. This limits blast radius and makes actions testable (ADR 0001).
- **Provider-neutral registry**: agents reference logical model routes; provider-specific behavior belongs behind adapters. This supports local/cloud choice without coupling agents to SDKs (ADR 0002).
- **Static registry before persistence**: the foundation uses illustrative in-memory definitions to stabilize API shapes. This is scaffolding, not routing.
- **React/TypeScript plus FastAPI/Pydantic**: provides strict UI types and an explicit typed API boundary with small, familiar runtimes.
- **Official and structured interfaces first**: APIs, CLIs, and DOM automation are preferred over visual cursor control because they are more reliable and policy-addressable.
- **No orchestration dependency yet**: LiteLLM, LangGraph, and Temporal remain options, not commitments; current needs do not justify them.

## Security model

Required invariant:

> The model may propose any action, but only a deterministic permission layer may authorize execution.

The target lifecycle is validated proposal → policy decision → exact-argument confirmation when required → scoped execution → append-only audit result. Inputs from users, models, web pages, documents, and tools are untrusted. Credentials must remain outside model context and be resolved only at the integration boundary with minimum scopes.

Current security reality:

- **Implementado**: no tool executor or provider client exists; settings expose environment-variable names rather than secret values; `.env` and common local data files are ignored; CORS is read-only and origin-configured; security/ADR documents define required boundaries.
- **En desarrollo**: API response tests check only basic secret-shape behavior. There are no policy, approval, audit, prompt-injection, authentication, authorization, rate-limit, or WebSocket security tests.
- **Planificado**: deterministic policy engine, immutable audit storage, encrypted secret storage, human approval UI, MFA for sensitive finance, sandboxing, short-lived capability grants, prompt-injection defenses, and integration-specific threat models.

Do not connect real funds, private keys, entry/safety devices, messaging, destructive desktop access, or sensitive personal data until the applicable policy, approval, audit, authentication, and sandbox requirements exist and are tested.

## Roadmap

### M0 — Foundation skeleton (Implementado)

Runnable dashboard demo; typed API discovery; static provider/model/agent definitions; heartbeat WebSocket; configuration schema; CI, containers, security design, and ADR baseline. “Implemented” here does not mean the layers are connected.

### M0.1 — Truth-connected control room (Próximo paso recomendado)

- Establish one canonical contract strategy and add cross-layer conformance tests.
- Fetch runtime configuration, providers, models, and agents from the API.
- Consume the heartbeat stream with connection/error/retry state.
- Mark all remaining sample telemetry explicitly as demo data.
- Add frontend integration tests and API WebSocket/configuration tests.

Exit criterion: the dashboard truthfully distinguishes backend state, unavailable features, and demo fixtures; no model provider is called.

### M1 — Talk, policy, and route (Planificado)

Persistent user-editable configuration; policy decision and audit envelope; approval inbox; text conversation; one OpenAI-compatible local adapter and one cloud adapter with streaming; per-agent routing, fallback, budgets, and health checks. Implement policy/audit foundations before enabling external-effect tools.

Exit criterion: one text conversation can delegate a read-only task to two approved profiles using different models, with validated inputs and every step visible and auditable.

### M2 — Useful personal assistant (Planificado)

Memory with provenance and retention controls; research/document tools; calendar and email drafts; notifications and recurring jobs; voice input/output. No sensitive write access.

### M3 — Local action layer (Planificado)

Paired signed desktop node over a justified secure transport; structured browser automation; sandboxed command/file changes; screenshot-bound vision fallback; Home Assistant read access before low-risk controls.

### M4 — Finance and advanced workflows (Planificado)

Read-only portfolio and public-address/exchange monitoring; reproducible financial analysis; trade drafts with external/hardware-wallet signing; mobile approval. No custody or agent-accessible withdrawal credentials.

### M5 — Ecosystem (Planificado)

Versioned tool/plugin SDK, signed manifests and capability review, theme ecosystem, deployment profiles, observability, evaluations, and reliability targets.

## Limitations and technical debt

- Git is initialized on `main` with `origin` set to `https://github.com/Polinss3/jarvis-os.git`. Repository history begins with the foundation import; no earlier local history exists.
- Frontend telemetry and backend registry are duplicated static fixtures. The web proxies exist but are unused.
- The JSON Schema is not used at runtime and differs from API/frontend models (`label`, `enabled`, `role`, `status`, `context_window`, and other fields).
- The API advertises a local provider as enabled and the UI advertises online systems even though no health check or provider call exists.
- Tests are minimal: no API failure cases, configuration overrides, WebSocket behavior, contract conformance, interaction flows, accessibility checks, or end-to-end coverage.
- `useBranding` trusts unvalidated `localStorage` JSON; malformed data can prevent rendering.
- npm manifests use `latest`; the lockfile pins current resolutions, but future lock refreshes may introduce breaking requirements. The current `jsdom` resolution requires Node `^22.22.2`, `^24.15.0`, or `>=26`, which is stricter than the repository's Node 20+ declaration.
- Python declares `>=3.12` without an upper bound. CI uses 3.12, while `uv` may choose a newer managed Python unless one is pinned.
- The test client currently emits a Starlette deprecation warning about its `httpx` integration.
- Google Fonts are fetched at runtime, which affects offline behavior and privacy expectations.
- Docker Compose has no health checks, persistent volumes, authentication, or production hardening.
- Generated TypeScript artifacts (`vite.config.js`, `vite.config.d.ts`, and `*.tsbuildinfo`) may appear beside sources but are ignored; `vite.config.ts` is the source of truth.
- `LICENSE` declares Apache 2.0 using an abbreviated notice rather than the canonical full license text; confirm/replace it before a public release.
- Cross-platform behavior is intended but only the current macOS environment and Linux CI configuration are evidenced.

## Conventions

- Reuse existing contracts before adding parallel abstractions; resolve drift explicitly.
- Provider SDK imports belong only in future adapter modules, never in agents.
- Every executable tool path requires validated typed arguments, deterministic policy, scoped credentials, explicit confirmation at the appropriate tier, and an audit event.
- Status in UI and documentation must say whether it is real, partial, simulated, or planned.
- Keep user personalization outside core logic and avoid hard-coded provider/model availability.
- Add tests for every behavior change and run the commands in `AGENTS.md` relevant to the change.
- Document why a production dependency or architecture component is needed before adding it.

## Decision log

- **ADR 0001, accepted**: use a deterministic control plane rather than an autonomous shell.
- **ADR 0002, accepted**: route through provider-neutral logical model entries.
- **Foundation documentation audit**: designate this file as the living source of truth and classify the current UI/registry as demonstration scaffolding until connected and verified.

## Verified commands

The foundation command set was executed successfully against the current files: `npm ci`, `npm run lint`, `npm run test`, `npm run build`, `npm run check`, `uv sync --locked`, `uv run ruff check .`, `uv run pytest`, both development-server startup commands, and `docker compose config`. Re-run the relevant commands after changes; a previous successful run is not evidence for modified code.
