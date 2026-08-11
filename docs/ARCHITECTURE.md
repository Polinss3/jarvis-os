# Target architecture and current foundation

## Current implementation

The current runtime is limited to a React dashboard using hard-coded demo data and a separate FastAPI service exposing static discovery lists plus a heartbeat WebSocket. Proxy configuration exists, but the web application does not call the API. There is no policy engine, supervisor, model gateway, tool gateway, persistence, or external integration yet. See `docs/PROJECT_CONTEXT.md` for the authoritative status.

## Target boundaries

JARVIS OS is intended to be a control plane, not one giant autonomous prompt. The target design separates six responsibilities:

1. **Experience layer** — web, voice, mobile, and future spatial interfaces.
2. **Control plane** — identities, sessions, tasks, events, and state.
3. **Policy engine** — deterministic authorization for every proposed tool action.
4. **Supervisor** — decomposes work and delegates to bounded agent profiles.
5. **Model gateway** — normalizes cloud and local inference providers.
6. **Tool gateway** — validates typed calls and forwards them to isolated integration nodes.

## Required execution lifecycle (Planificado)

```mermaid
sequenceDiagram
  participant U as User
  participant S as Supervisor
  participant P as Policy
  participant T as Tool gateway
  U->>S: Goal
  S->>P: Proposed typed action
  P-->>U: Confirmation when required
  P->>T: Authorized action
  T-->>S: Typed result + audit id
  S-->>U: Outcome
```

This lifecycle is a security requirement, not implemented behavior. No future model response may itself be an authorization. A policy decision is required even for automatic, read-only operations so the audit trail remains complete.

## Model gateway contract (Planificado)

Agents refer to a model registry entry. The entry specifies provider, upstream model identifier, capabilities, location, timeout, cost budget, privacy class, and fallback chain. Provider adapters implement one internal request/streaming contract.

Candidate initial adapters, none currently implemented:

- OpenAI cloud;
- Anthropic cloud;
- Google Gemini cloud;
- OpenRouter cloud;
- OpenAI-compatible endpoint for Ollama, vLLM, LM Studio, llama.cpp, and LocalAI.

Provider credentials stay in a secret store and are resolved by the gateway. They are not returned through configuration APIs or placed in agent state.

## Agent contract (Planificado)

An agent profile contains:

- stable identity and purpose;
- assigned model route and fallback policy;
- allowed tool capabilities;
- autonomy ceiling (`read`, `draft`, `confirm`, or `blocked`);
- time, token, concurrency, and cost budgets;
- memory scopes it may read or write.

Dynamic subagents may be created only as ephemeral instances of an approved profile. Prompts cannot create new permissions.

## Persistence options (Planificado, not selected)

- Relational database such as PostgreSQL: users, tasks, agent runs, policies, approvals, and configuration.
- Append-only event store: action and audit timeline.
- Search/vector index if justified: derived memory, always linked to source records.
- Secret manager: provider and integration credentials.
- Object storage when needed: user-approved artifacts.

No persistence technology has been adopted. The foundation uses static registry data so interfaces and contracts can stabilize before introducing a database.
