# Progressive roadmap

Detailed current status and limitations live in `docs/PROJECT_CONTEXT.md`. A checked item means the described limited behavior exists; it does not promote mock data into a real integration.

## M0 — Foundation skeleton (current)

- [x] Monorepo layout and contributor guidance.
- [x] Responsive command-dashboard demo and browser-local customization tokens.
- [x] Typed static provider, model, and agent definitions.
- [x] FastAPI discovery endpoints and heartbeat-only WebSocket.
- [x] Target security boundaries and architecture decisions documented; enforcement is not implemented.
- [x] CI, unit-test baseline, Dockerfiles, and local Compose topology.

## M0.1 — Truth-connected control room (next)

- [ ] Choose one canonical contract strategy and test cross-layer conformance.
- [ ] Load runtime configuration, providers, models, and agents from the API.
- [ ] Consume heartbeat events with explicit connection, error, and retry states.
- [ ] Label remaining UI fixtures and unavailable actions as demo/planned.
- [ ] Add frontend integration and API WebSocket/configuration tests.

Exit criterion: the dashboard truthfully distinguishes backend state, unavailable features, and demo fixtures without calling a model provider.

## M1 — Talk, policy, and route

- [ ] Persistent, user-editable configuration and settings UI.
- [ ] Deterministic policy decision and append-only audit envelope.
- [ ] Approval inbox for exact proposed arguments.
- [ ] OpenAI-compatible local adapter with streaming.
- [ ] One cloud model adapter with streaming.
- [ ] Per-agent routing, fallback, budgets, and health checks.
- [ ] Text conversation and run timeline connected to real events.

Exit criterion: one conversation delegates a read-only task to two approved agent profiles using different models, with validated inputs and every step visible and auditable.

## M2 — Useful personal assistant

- [ ] Memory with provenance and user-controlled retention.
- [ ] Research and document tools.
- [ ] Calendar and email drafts.
- [ ] Notifications, recurring jobs, and durable workflows.
- [ ] Voice input/output.

Exit criterion: daily use for research and administration without sensitive write access.

## M3 — Local action layer

- [ ] Signed desktop node paired over a justified secure transport.
- [ ] Browser automation via structured DOM.
- [ ] Sandboxed command execution and file diffs.
- [ ] Computer-vision fallback with screenshot-bound approval.
- [ ] Home Assistant read access, then low-risk controls.

Exit criterion: safe, observable computer and home actions with confirmations and rollback where possible.

## M4 — Finance and advanced workflows

- [ ] PSD2/broker read-only portfolio ingestion.
- [ ] Public-address and exchange read-only crypto monitoring.
- [ ] Financial agent with reproducible calculations and source links.
- [ ] Trade drafts and hardware-wallet handoff; no autonomous signing.
- [ ] Mobile companion and remote approval.

Exit criterion: unified financial analysis with zero custody and no agent-accessible withdrawal credentials.

## M5 — Ecosystem

- [ ] Versioned plugin/tool SDK.
- [ ] Signed integration manifests and capability review.
- [ ] Theme/plugin marketplace specification.
- [ ] Multi-user/self-hosted deployment profiles.
- [ ] Observability, evaluations, and reliability targets.
