---
id: STORY-010
type: story
title: Backend bootstrap, unified auth/RBAC, server-side map engine & Tier 1 preview API
status: ready
signals:
  - SIG-006
epic: EPIC-006
iteration: 1
tasks:
  - TASK-024
domains:
  - map-studio
  - admin-auth
repos:
  - be
journeys:
  - UJ-001
  - UJ-002
  - UJ-004
actor: operator
living_docs:
  - system/02-architecture.md
  - domains/map-studio/contracts.md
  - domains/admin-auth/requirements.md
  - domains/admin-auth/contracts.md
owner: "@zhy1co"
date: 2026-12-24
---

# STORY-010: Backend bootstrap, unified auth/RBAC, server-side map engine & Tier 1 preview API

## Value Statement
**As a** workshop owner and operator, **I want** an independent Node.js/TypeScript backend (`be`) handling user/admin authentication, upstream geo fetching, Tier 1 open-shell preview generation, and role-gated fabrication exports, **so that** proprietary map logic and print-ready files never leak to the public client.

## Acceptance Criteria
1. `zhmy-workshop/be` boots cleanly with Node.js 22, TypeScript, Fastify, PostgreSQL/Prisma, `/health`, and automated CI (`typecheck`, `test`, `build`).
2. Unified auth endpoints (`/api/v1/auth/{register,login,logout,me}`) use Argon2id hashing, `HttpOnly`/`SameSite=Lax` cookies, rate limiting, and RBAC (`CUSTOMER`, `OPERATOR`, `ADMIN`).
3. Existing TS map/DEM/OSM/multipolygon engine runs server-side with caching and upstream fallbacks.
4. `POST /api/v1/maps/preview` requires authentication (`401` for guests) and returns a Tier 1 decimated open-shell preview mesh (no bottom cap or side skirts, normalized unit coordinates, vertex colors + water cutout mask).
5. `POST /api/v1/admin/maps/export` requires `ADMIN` or `OPERATOR` (`403` for `CUSTOMER`, `401` for guests) and returns full-resolution watertight `.STL`, `16-bit .PNG`, `.SVG`, or `.JSON`.

## Task Plan (Handed off to Govern)
- [ ] `TASK-024` (`be`): [`TASK-024-be-bootstrap-auth-preview.md`](../../../govern/active/EPIC-006-iter-1-protected-backend/TASK-024-be-bootstrap-auth-preview.md)

## Linked Governance & Outcomes
- Govern: [`GOV-005`](../../../govern/active/EPIC-006-iter-1-protected-backend/GOV-005-gate.md)
- Evolve: _TBD (`EVO-NNN`)_
