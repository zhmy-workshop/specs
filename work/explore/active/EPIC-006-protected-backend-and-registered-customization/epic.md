---
id: EPIC-006
type: epic
title: Protected Backend Map Engine, Tier 1 Preview & Registered-User Customization
status: ready
signals:
  - SIG-006
domains:
  - map-studio
  - admin-auth
  - web-shop
repos:
  - be
  - fe
journeys:
  - UJ-001
  - UJ-002
  - UJ-004
living_docs:
  - system/02-architecture.md
  - system/07-adr/ADR-003-node-ts-backend-tier1-preview-and-account-gated-customization.md
  - domains/map-studio/requirements.md
  - domains/map-studio/design.md
  - domains/map-studio/contracts.md
  - domains/admin-auth/requirements.md
  - domains/admin-auth/contracts.md
owner: "@zhy1co"
date: 2026-12-24
---

# EPIC-006: Protected Backend Map Engine, Tier 1 Preview & Registered-User Customization

## Goal
Protect **žmi_radionica**'s proprietary map generation and fabrication pipeline (`SIG-006`) by standing up the independent **`be`** repository (**Node.js 22 + TypeScript + Fastify + PostgreSQL/Prisma** per [`ADR-003`](../../../../system/07-adr/ADR-003-node-ts-backend-tier1-preview-and-account-gated-customization.md)), moving all DEM/OSM fetching, mesh generation, and fabrication exporters off the browser bundle, serving **Tier 1** decimated open-shell preview meshes for smooth interactive Three.js orbiting, and gating interactive map & 3D model customization behind registered user accounts (`CUSTOMER` / `OPERATOR` / `ADMIN`).

## User Journeys & E2E Test Focus
- `UJ-001` (`configure-map`): Guests browse static/curated gallery showcases and are prompted to register/sign in to customize maps; authenticated users fetch Tier 1 open-shell preview meshes from `be` with zero direct browser calls to Overpass, OSM API 0.6 `/map`, or AWS Terrarium.
- `UJ-002` (`export-fabrication-files`): Public `fe` bundle contains zero `.STL`, `16-bit .PNG`, `.SVG`, or workshop cut-list `.JSON` exporters; only `ADMIN` / `OPERATOR` sessions can invoke `POST /api/v1/admin/maps/export`.
- `UJ-004` (`admin-login`): Unified auth in `be` issues `HttpOnly` sessions with Argon2id hashing, rate limiting, and RBAC separation between `CUSTOMER`, `OPERATOR`, and `ADMIN`.

## Rolling-Wave Iteration Roadmap

| Iteration | Demo / Review Goal | Stories | Status | Depends On |
|---|---|---|---|---|
| **Iteration 1** | `be` bootstrap (Node/TS/Fastify/Prisma), unified auth + RBAC, server-side map engine, Tier 1 open-shell preview API, admin-only export API, `fe` registered-user gate & exporter removal | `STORY-010`, `STORY-011` | `ready` | `ADR-003` |
| **Iteration 2** | *Admin Portal UI & Order Persistence (`SIG-008`, `EPIC-003` alignment) + Simplified Shopper UI (`SIG-009`)* | `TBD` | `draft` | Iteration 1 review |
| **Iteration 3** | *Meshy.ai Image-to-3D Figurine Try-Out API & Per-Account Quotas (`SIG-010`)* | `TBD` | `draft` | Iteration 2 review |

## Scope Boundaries
### In Scope (Iteration 1)
- Independent `be` repository (`Node.js 22`, `TypeScript`, `Fastify`, `PostgreSQL`/`Prisma`, CI).
- Unified `User` + `Session` auth with Argon2id, `HttpOnly`/`SameSite=Lax` cookies, rate limiting, and `CUSTOMER` / `OPERATOR` / `ADMIN` RBAC.
- Port existing TS map engine (`elevation`, `overpass` with multipolygon water holes, `meshBuilder`, exporters) into `be` with server-side caching.
- Tier 1 open-shell preview endpoint (`POST /api/v1/maps/preview`) and admin-only export endpoint (`POST /api/v1/admin/maps/export`).
- `fe` guest showcase mode, register/login/logout UI, Tier 1 preview integration, and removal of public exporters.

### Out of Scope (for now)
- Python `job-prep-service` daemon (`ADR-002`, delayed until `trimesh`/slicer/CAM automation is needed).
- Meshy.ai API integration (`SIG-010`, planned for Iteration 3).
- Admin Orders Dashboard UI (`SIG-008`, planned for Iteration 2).

## Linked Governance & Outcomes
- ADR: [`ADR-003`](../../../../system/07-adr/ADR-003-node-ts-backend-tier1-preview-and-account-gated-customization.md)
- Govern: [`GOV-005`](../../../govern/active/EPIC-006-iter-1-protected-backend/GOV-005-gate.md)
- Evolve: _TBD (`EVO-NNN`)_
