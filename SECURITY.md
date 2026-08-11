# Security policy

This project is pre-1.0 and must not be trusted with real funds, private keys, home entry systems, or destructive computer access.

Please report vulnerabilities privately to the repository maintainers. Do not include live credentials or personal information. Public issues are appropriate for hardening ideas that do not disclose an exploitable path.

Required security baseline before any consequential integration is enabled (documented, but not yet implemented in the foundation prototype):

- secrets loaded at runtime and excluded from logs;
- explicit policy decision before every tool execution;
- human confirmation for consequential actions;
- immutable audit events with request, decision, and result identifiers;
- isolated credentials per integration and minimum scopes;
- no seed phrases or private keys available to the model process.
