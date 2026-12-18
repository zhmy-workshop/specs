---
id: STORY-NNN
type: story
title: User or Workshop Outcome Title
status: draft                    # draft | scoped | ready | archived
signals:
  - SIG-NNN
epic: null                       # EPIC-NNN (optional — leave null for standalone Stories)
iteration: null                  # e.g. 1, 2 (optional — Demo/Review checkpoint inside the Epic)
tasks:
  - TASK-NNN
domain: map-studio               # map-studio | web-shop | admin-auth | order-management | job-prep-and-fabrication
repos:
  - fe
components:
  - fe/src/...
actor: buyer                     # buyer | admin | operator | remote-worker
journey: configure-map           # configure-map | checkout | manage-order | prep-fabrication | print-cnc
living_docs:
  - domains/map-studio/requirements.md
  - domains/map-studio/design.md
  - domains/map-studio/test-cases.md
owner: "@username"
date: YYYY-MM-DD
---

# STORY-NNN: User or Workshop Outcome Title

> **Kanban Card:** Stories are the primary deliverable unit flowing across **Explore → Govern → Evolve**. Once verified and promoted into `living_docs`, move to `02-explore/archive/`.

## Value Statement
**As a** `<actor>`, **I want** `<capability>`, **so that** `<measurable outcome>`.

## Acceptance Criteria
1. Verifiable outcome 1
2. Verifiable outcome 2

## Task Plan (Handed off to Govern)
- [ ] `TASK-NNN` (`<repo>`): Concrete implementation unit
- [ ] `TASK-NNN` (`<repo>`): Concrete implementation unit

## Living Docs to Update Before Done
- [ ] `domains/<domain>/requirements.md`
- [ ] `domains/<domain>/design.md`
- [ ] `domains/<domain>/test-cases.md`

## Linked Governance & Outcomes
- Govern: `GOV-NNN`
- Evolve: `EVO-NNN`
