---
id: EPIC-007
type: epic
title: Security, Reliability & Performance Hardening (Track 1)
status: ready
signals:
  - SIG-028
  - SIG-030
  - SIG-031
  - SIG-032
  - SIG-033
  - SIG-034
  - SIG-035
  - SIG-036
  - SIG-037
domains:
  - map-studio
  - admin-auth
repos:
  - be
  - fe
journeys:
  - UJ-001
  - UJ-002
  - UJ-004
living_docs:
  - system/02-architecture.md
  - system/04-requirements.md
  - domains/map-studio/requirements.md
  - domains/map-studio/contracts.md
  - domains/admin-auth/requirements.md
owner: "@zhy1co"
date: 2026-12-25
---

# EPIC-007: Security, Reliability & Performance Hardening (Track 1)

## Goal
Harden **žmi_radionica** across both **`be`** and **`fe`** by eliminating reproducible DoS/timing/event-loop/dependency risks, moving Nominatim place search behind the backend for user privacy, compressing and caching Tier 1 preview payloads, guarding the client 3D decoder, fixing flaky/Node 22 tests, and switching `Preview3D` to on-demand rendering.

## User Journeys & E2E Test Focus
- `UJ-001` (`configure-map`): Place search routes through `be` (zero browser calls to Nominatim), corrupted payloads fail gracefully, oversized bboxes return `400`, and `Preview3D` renders on demand with fast compressed/cached responses.
- `UJ-002` (`export-fabrication-files`): Admin exports respect max bbox bounds and tile caps.
- `UJ-004` (`admin-login`): Auth resists timing email enumeration, runs Argon2id off the main event loop, cleans expired sessions, emits `@fastify/helmet` headers, and applies global rate limits + `trustProxy`.

## Rolling-Wave Iteration Roadmap

| Iteration | Demo / Review Goal | Stories | Status | Depends On |
|---|---|---|---|---|
| **Iteration 1** | Complete `be` security/reliability/perf hardening + `fe` decoder guard, search proxy, and on-demand 3D rendering | `STORY-012`, `STORY-013` | `ready` | `EPIC-006` |

## Linked Governance & Outcomes
- Govern: [`GOV-006`](../../../govern/active/EPIC-007-iter-1-hardening/GOV-006-gate.md)
- Evolve: _TBD (`EVO-NNN`)_
