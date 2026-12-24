---
id: GOV-005
title: Protected Backend Map Engine, Tier 1 Preview & Registered-User Gate
status: task-plan
epic: EPIC-006
stories:
  - STORY-010
  - STORY-011
task_ids:
  - TASK-024
  - TASK-025
signals:
  - SIG-006
repos_touched:
  - be
  - fe
implementer: "@zhy1co"
date: 2026-12-24
---

# GOV-005: Protected Backend Map Engine, Tier 1 Preview & Registered-User Gate

## Summary of Changes
Iteration 1 governance gate for **`EPIC-006`**, promoting **`SIG-006`** into concrete single-repo tasks:
- **`TASK-024` (`be`):** Bootstrap the independent Node.js 22 + TypeScript + Fastify + PostgreSQL (Prisma) backend, implement unified `CUSTOMER` / `OPERATOR` / `ADMIN` auth, port the existing TS map engine server-side, expose Tier 1 open-shell `POST /api/v1/maps/preview`, and expose role-gated `POST /api/v1/admin/maps/export`.
- **`TASK-025` (`fe`):** Add guest showcase mode and register/login/logout flows, gate interactive map customization to registered users, switch 3D preview to `be` Tier 1 open-shell meshes, and remove all public `.STL` / `16-bit .PNG` / `.SVG` / `.JSON` exporters from the browser bundle.

## Key Technical / Fabrication Decisions
- See [`ADR-003`](../../../../system/07-adr/ADR-003-node-ts-backend-tier1-preview-and-account-gated-customization.md):
  - **Stack:** Node.js 22 + TypeScript + Fastify + PostgreSQL (Prisma) for `be`; delay Python until `job-prep-service` needs `trimesh`/slicer/CAM automation.
  - **Preview Protection:** Tier 1 decimated open-shell mesh (no bottom cap/side walls, normalized unit scale).
  - **Access Policy:** Guests browse showcases only; registered users unlock interactive customization; `ADMIN` / `OPERATOR` access full-resolution fabrication exports.

## Files & Repos Touched (Planned)
- `be`: new repository (`zhmy-workshop/be`)
- `fe`: auth UI, guest showcase gate, Tier 1 preview client, exporter removal

## Verification Checklist (Definition of Done)
- [ ] `TASK-024` (`be`) automated build, typecheck, and unit/integration tests pass
- [ ] `TASK-025` (`fe`) `npm run build` passes with zero client-side exporters and zero direct DEM/OSM/Overpass browser calls
- [ ] Tier 1 preview mesh verified non-manifold / open-shell (unprintable as raw STL) while orbiting smoothly in Three.js
- [ ] Admin export endpoint verified `401` for guests, `403` for `CUSTOMER`, `200` for `OPERATOR` / `ADMIN`
- [ ] Bilingual `SR` / `EN` copy & responsive mobile UI verified in `fe`
- [ ] **Living Source of Truth updated (`system/` & `domains/`):**
  - [ ] `system/02-architecture.md` & `system/08-user-journeys.md` updated
  - [ ] `domains/map-studio/` & `domains/admin-auth/` docs updated
  - [ ] `npm run ontology:build` & `ontology:validate` pass with `0` errors
- [ ] Move `GOV-005` to `work/govern/done/` and archive delivered stories after verification
- [ ] Link to `work/evolve/active/EVO-NNN-*.md`
