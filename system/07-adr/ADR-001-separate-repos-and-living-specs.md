# ADR-001: Separate Repositories with Living `specs` Repo as Source of Truth

- **Status:** Accepted
- **Date:** 2026-12-16
- **Owners:** `@zhy1co`

## Context
**žmi_radionica** (`zhmy_workshop`) will grow from a client-side 3D Map Studio (`fe`) into a multi-service system including a web shop, admin portal, order management backend (`be`), and remote workshop fabrication workers (`job-prep-service`, future `printer-service` / `cnc-service`).

We want:
1. Every deployable app/service isolated in its own Git repository so each can deploy independently.
2. Every specification separated cleanly by system concern and domain capability so the entire stack can be rebuilt from specifications alone.
3. Delivered Epics never to act as the current source of truth (avoiding having to replay historical Epics to understand the system).

## Decision
1. Maintain separate Git repositories per deployable unit (`specs`, `fe`, and future `be`, `job-prep-service`, `printer-service`, `cnc-service`, `deploy`).
2. Designate `specs/system/` and `specs/domains/` as the **Living Source of Truth** (HLD, Architecture, Diagrams, Requirements, Contracts, Test Plan, DevOps Plan, ADRs).
3. Restrict `02-explore/` Epics to **future work only**. As a mandatory Govern (Definition of Done) step, every delivered change updates the Living Source of Truth docs and moves completed Epics to `02-explore/archive/` as historical context.

## Consequences
### Positive
- Clean boundaries, independent CI/CD, and independent deployments per repo.
- Any developer or AI can understand or rebuild the entire system solely from `specs/system/` and `specs/domains/`.
- Zero ambiguity between "what exists today" and "what we planned/changed in the past".

### Negative / Trade-offs
- Cross-service features require coordinated PRs across multiple repos (`specs` → `be` → `fe` / `job-prep-service`).
- Requires strict discipline in the Govern stage to keep living docs synchronized with code.

## Alternatives Considered
- **Single Monorepo (`apps/` + `specs/`):** Simpler atomic PRs across services, but rejected in favor of independent repositories for multi-app and hardware-service isolation.
- **Using Epics as permanent documentation:** Rejected because historical deltas diverge and become unreadable as a rebuild blueprint.
