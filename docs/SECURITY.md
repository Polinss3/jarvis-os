# Threat model and permission design

## Trust boundaries

- User input, model output, web content, documents, and tool responses are untrusted.
- Models never receive raw credentials.
- A tool node receives only a short-lived, scope-limited authorization.
- Consequential actions require confirmation tied to the exact action arguments.

## Permission tiers

| Tier | Examples | Default |
| --- | --- | --- |
| Read | balances, sensors, repository status | automatic when explicitly connected |
| Draft | email draft, proposed trade, automation plan | automatic, no external effect |
| Act | send message, change thermostat, modify file | explicit confirmation |
| Sensitive | payment, trade, wallet signature, lock, deletion | confirmation + strong authentication |
| Forbidden | export secrets, reveal seed phrase, disable audit | never |

## High-risk domains

### Finance and crypto

- Start with read-only connections.
- Trading keys must not have withdrawal scope.
- Wallet signing occurs outside the agent process, preferably on a hardware wallet.
- Show instrument, side, quantity, price bounds, fees, and destination before confirmation.

### Home automation

- Separate convenience devices from safety/entry devices.
- Locks, doors, alarms, ovens, and similar devices are sensitive actions.
- Local Home Assistant access should use a dedicated identity and minimal scopes.

### Desktop control

- Prefer APIs, command-line interfaces, and browser DOM automation.
- Use vision/cursor automation only in a sandboxed desktop session.
- Block password managers, authentication prompts, seed phrases, and secret stores from observation.
- Bind approval to a screenshot/diff or structured change preview.

## Before real integrations

The following are release blockers: authentication, encrypted secret storage, policy evaluation, approval UX, audit events, rate limits, prompt-injection defenses, integration-specific threat models, backup/restore, and security tests.
