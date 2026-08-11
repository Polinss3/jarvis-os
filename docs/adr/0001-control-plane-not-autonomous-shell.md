# ADR 0001: The assistant is a control plane, not an autonomous shell

- Status: Accepted
- Date: 2026-08-11

## Decision

Model responses may propose typed actions, but only deterministic policy code can authorize them. Tool execution runs behind a gateway with schema validation, scoped credentials, and audit events.

## Consequences

- Adding tools requires more work than exposing arbitrary Python or shell access.
- Actions are observable, testable, revocable, and safer to run across heterogeneous models.
- Local and cloud models can be swapped without changing the security boundary.
