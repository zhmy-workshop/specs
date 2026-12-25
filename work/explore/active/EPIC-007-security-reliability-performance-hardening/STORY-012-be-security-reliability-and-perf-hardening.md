---
id: STORY-012
type: story
title: Backend security, reliability, privacy proxy & performance hardening
status: ready
signals:
  - SIG-030
  - SIG-031
  - SIG-032
  - SIG-033
  - SIG-035
  - SIG-036
  - SIG-037
epic: EPIC-007
iteration: 1
tasks:
  - TASK-026
domains:
  - map-studio
  - admin-auth
repos:
  - be
journeys:
  - UJ-001
  - UJ-002
  - UJ-004
actor: admin
living_docs:
  - system/02-architecture.md
  - domains/map-studio/contracts.md
  - domains/admin-auth/requirements.md
owner: "@zhy1co"
date: 2026-12-25
---

# STORY-012: Backend security, reliability, privacy proxy & performance hardening

## Value Statement
**As a** workshop administrator and operator, **I want** `be` hardened against bbox/tile-explosion DoS, Argon2id timing enumeration and main-thread stalls, missing security headers, dependency vulnerabilities, uncompressed payloads, unproxied place searches, and flaky Node 22 tests, **so that** the API stays secure, fast, and reliable under public traffic.

## Acceptance Criteria
1. Oversized map bounding boxes (`> 3°` or `> 250 km` span) return `400`, and `elevation.ts` caps zoom/tile count (`<= 16` tiles, never falling back to `z = 8`).
2. Auth uses async Argon2id off the main thread, runs dummy-hash verification when user is null (constant-time email check), periodically deletes expired sessions, and enables global rate limiting + `trustProxy`.
3. `@fastify/helmet` emits standard HTTP security headers and `@fastify/compress` enables gzip/brotli responses.
4. `GET /api/v1/maps/search?q=...` proxies Nominatim with caching, rate limiting, and a compliant `User-Agent`.
5. Vulnerable dependencies are upgraded (`zod`, `vitest`, etc.) with `npm audit --omit=dev` clean or documented upstream advisories.
6. Vitest timeout (`15000 ms`) and Node 22 `$scrypt$` / Node 24+ `$argon2id$` assertions pass reliably.

## Task Plan (Handed off to Govern)
- [ ] `TASK-026` (`be`): [`TASK-026-be-hardening.md`](../../../govern/active/EPIC-007-iter-1-hardening/TASK-026-be-hardening.md)

## Linked Governance & Outcomes
- Govern: [`GOV-006`](../../../govern/active/EPIC-007-iter-1-hardening/GOV-006-gate.md)
- Evolve: _TBD (`EVO-NNN`)_
