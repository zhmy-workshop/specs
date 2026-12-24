---
id: TASK-024
type: task
title: Bootstrap Node.js/TS Fastify be repo with unified auth, map engine & Tier 1 preview API
status: planned
story: STORY-010
epic: EPIC-006
domain: map-studio
repo: be
components:
  - package.json
  - tsconfig.json
  - prisma/schema.prisma
  - src/server.ts
  - src/auth/
  - src/map-engine/
  - src/routes/
  - .github/workflows/ci.yml
branch: feature/TASK-024-be-bootstrap-auth-tier1-preview
assignee: "@zhy1co"
date: 2026-12-24
---

# TASK-024: Bootstrap Node.js/TS Fastify be repo with unified auth, map engine & Tier 1 preview API

## Implementation Plan
1. Initialize `c:\projects\zhmy_workshop\be` (`zhmy-workshop/be`) with Node.js 22, TypeScript, Fastify, Prisma (PostgreSQL), Vitest, and GitHub Actions CI (`typecheck`, `test`, `build`).
2. Add `/health` endpoint and structured environment configuration (`.env.example`).
3. Implement unified `User` and `Session` models with Argon2id password hashing, `HttpOnly`/`SameSite=Lax` cookies, rate-limited `/api/v1/auth/{register,login,logout,me}`, and RBAC middleware supporting `CUSTOMER`, `OPERATOR`, and `ADMIN`.
4. Port existing TS geo & fabrication engine (`elevation`, `overpass` preserving OSM relation multipolygon water holes, `meshBuilder`, `stlExporter`, `heightmapExporter`, `svgExporter`, `specExporter`) into `src/map-engine/` with server-side DEM/OSM caching and upstream fallbacks.
5. Implement `POST /api/v1/maps/preview` returning a **Tier 1** decimated open-shell mesh (no bottom cap or side walls, normalized unit scale, vertex colors + water cutout mask) behind auth + per-user rate limits.
6. Implement `POST /api/v1/admin/maps/export` gated to `ADMIN` / `OPERATOR` returning full-resolution watertight `.STL`, `16-bit .PNG`, `.SVG`, or workshop cut-list `.JSON`.
7. Add automated unit & integration tests covering auth/RBAC, rate limiting, Tier 1 open-shell invariants, and admin export authorization.

## Acceptance Criteria (ACs)
- [ ] `AC-1`: `be` repo initialized with Node 22 + TypeScript + Fastify + Prisma (PostgreSQL) + CI workflow (`typecheck`, `test`, `build`) and `/health` endpoint.
- [ ] `AC-2`: Unified `User` + `Session` schema with Argon2id password hashing, `HttpOnly`/`SameSite=Lax` auth cookies, rate-limited `/api/v1/auth/{register,login,logout,me}`, and RBAC middleware (`CUSTOMER`, `OPERATOR`, `ADMIN`).
- [ ] `AC-3`: Existing TS geo & mesh engine (`elevation`, `overpass` with multipolygon water holes, `meshBuilder`, `stlExporter`, `heightmapExporter`, `svgExporter`, `specExporter`) ported into `be` with server-side DEM/OSM caching and upstream error fallbacks.
- [ ] `AC-4`: `POST /api/v1/maps/preview` requires an authenticated session (`401` for guests), enforces per-user rate limits, and returns a **Tier 1** decimated open-shell mesh (no bottom cap/side walls, normalized unit coordinates, vertex colors + water cutout mask) suitable for Three.js preview but unprintable as a watertight STL.
- [ ] `AC-5`: `POST /api/v1/admin/maps/export` requires `ADMIN` or `OPERATOR` role (`403` for `CUSTOMER`, `401` for guests) and returns full-resolution watertight `.STL`, 16-bit `.PNG`, `.SVG`, or `.JSON`.
- [ ] `AC-6`: Automated unit/integration tests cover auth/RBAC, rate limiting, Tier 1 preview non-manifold properties, and admin export authorization.

## Verification Steps
- [ ] All ACs above verified
- [ ] Automated build / typecheck / unit tests pass
- [ ] PR opened into `dev` and linked in `GOV-005-gate.md`
