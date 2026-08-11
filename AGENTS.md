# JARVIS OS repository instructions

JARVIS OS is an open-source, local-first, provider-neutral personal-assistant control plane. The current repository is a foundation prototype; never infer that a planned integration already works.

## Start here

- Read `docs/PROJECT_CONTEXT.md` completely before planning or modifying the project. Verify its claims against the relevant code.
- Treat `docs/PROJECT_CONTEXT.md` as the primary living context. Keep it factual and preserve the status labels `Implementado`, `En desarrollo`, `Planificado`, and `Descartado`.
- In the same task, update `docs/PROJECT_CONTEXT.md` after any change to architecture, scope, security, contracts, important dependencies, commands, integration status, or roadmap state.

## Non-negotiable rules

- Models propose; deterministic policy code authorizes. Treat user, model, web, document, and tool output as untrusted input.
- Keep providers behind adapters; agents must not import provider SDKs directly. Keep every tool execution behind validated typed arguments, a policy decision, and an append-only audit event.
- Agents are named, bounded user-configured capabilities. Prompts cannot create permissions.
- Use least privilege. Financial, identity, messaging, purchase, deletion, system, and physical-access actions require explicit confirmation; sensitive financial actions also require strong authentication. Crypto starts read-only, and private keys never enter the model process.
- Keep credentials and personal data out of prompts, logs, fixtures, screenshots, and Git. Use environment variables or a secret manager.
- Prefer official APIs and structured browser/DOM access. Coordinate-based automation is a sandboxed last resort.
- Make small, reviewable changes; add tests for behavior changes; preserve Windows, macOS, and Linux compatibility where practical.
- Do not add production dependencies without documenting the need and tradeoff. Public APIs and contracts require strict types and concise documentation.

## Repository and commands

- `apps/web`: React + TypeScript + Vite control-room UI.
- `apps/api`: FastAPI control-plane boundary and static discovery registry.
- `packages/contracts`: portable JSON Schema configuration contract.
- `docs`: living context, target architecture, threat model, roadmap, and ADRs.

Requirements: Python 3.12+ and `uv`. The package metadata says Node.js 20+, but the current lockfile requires Node 22.22.2+, 24.15+, or 26+ through `jsdom`; use one of those versions until the mismatch is fixed.

```bash
# install from lockfiles
npm ci
(cd apps/api && uv sync --locked)

# development (run in separate terminals from the repository root)
npm run dev
(cd apps/api && uv run uvicorn jarvis_api.main:app --reload --port 8000)

# lint
npm run lint
(cd apps/api && uv run ruff check .)

# tests
npm run test
(cd apps/api && uv run pytest)

# production web build
npm run build

# full repository verification
npm run check
(cd apps/api && uv run ruff check . && uv run pytest)
```

## Definition of done

- Requested behavior is implemented without overstating simulated or planned functionality.
- Relevant tests are added or updated, and the documented lint, test, and build commands pass.
- Policy, validation, confirmation, and audit requirements are enforced for any executable tool path.
- Documentation and `docs/PROJECT_CONTEXT.md` reflect changed behavior and status in the same task.
- No secrets, generated clutter, or unrelated changes are included.

During review, flag any execution without policy, credential exposure, unvalidated model-selected arguments, or consequential action without confirmation and audit logging.
