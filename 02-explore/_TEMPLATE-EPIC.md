---
id: EPIC-NNN
type: epic
title: Epic Title
status: draft                    # draft | scoped | ready | archived
signals:
  - SIG-NNN
domain: order-management         # primary domain (or list if cross-domain)
repos:
  - fe
  - be
actor: admin                     # buyer | admin | operator | remote-worker
journey: manage-order            # configure-map | checkout | manage-order | prep-fabrication | print-cnc
living_docs:
  - system/01-hld.md
  - system/02-architecture.md
  - domains/<domain>/requirements.md
  - domains/<domain>/design.md
  - domains/<domain>/contracts.md
  - domains/<domain>/test-cases.md
owner: "@username"
date: YYYY-MM-DD
---

# EPIC-NNN: Epic Title

> **Lifecycle Note:** An Epic is an optional umbrella for large multi-story work. Use the **Rolling-Wave Story Roadmap** below — shape only the next Story to `ready`, and leave later Stories as `draft (TBD)` until real **Evolve** feedback arrives. Once all Stories are delivered and `living_docs` are updated, move this Epic to `02-explore/archive/`.

## Goal
One clear paragraph stating what this initiative unlocks for buyers and the workshop.

## User Journeys & E2E Test Focus
List the canonical journeys from `system/08-user-journeys.md` (or new journeys this Epic introduces) that E2E testing must verify:
- `UJ-NNN` (`<journey-slug>`): Happy path & key E2E edge cases to verify before closing this Epic.

## Rolling-Wave Iteration Roadmap (Demo / Review Checkpoints)

| Iteration | Demo / Review Goal | Stories | Status | Depends On |
|---|---|---|---|---|
| **Iteration 1** | Reviewable scaffold / first demoable slice | `STORY-NNN` | `ready` | — |
| **Iteration 2** | *TBD — shaped after Iteration 1 demo & feedback* | `STORY-NNN` | `draft` *(TBD)* | Iteration 1 review OK |
| **Iteration 3** | *High-level future direction* | `TBD` | `draft` *(horizon)* | Iteration 2 review OK |

## Scope Boundaries
### In Scope
- Item 1

### Out of Scope (for now)
- Deferred item

## Target Living Docs Affected (DoD Gate)
- [ ] `system/...`
- [ ] `domains/<domain>/...`

## Linked Governance & Outcomes
- Govern: `GOV-NNN`
- Evolve: `EVO-NNN`
