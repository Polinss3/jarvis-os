# ADR 0002: Provider-neutral model registry

- Status: Accepted
- Date: 2026-08-11

## Decision

Agents reference logical model entries. Provider-specific SDKs and identifiers stay inside gateway adapters. Cloud services and OpenAI-compatible local servers share one internal streaming contract.

## Consequences

- Different agents can use different providers or local machines.
- Fallback, privacy, cost, and latency policies can be configured centrally.
- Provider-specific features require explicit capability negotiation instead of leaking through the application.
