---
id: STORY-011
type: story
title: Frontend registered-user customization gate, Tier 1 preview & exporter removal
status: ready
signals:
  - SIG-006
epic: EPIC-006
iteration: 1
tasks:
  - TASK-025
domains:
  - map-studio
  - admin-auth
  - web-shop
repos:
  - fe
journeys:
  - UJ-001
  - UJ-002
actor: buyer
living_docs:
  - domains/map-studio/requirements.md
  - domains/map-studio/design.md
  - domains/map-studio/test-cases.md
owner: "@zhy1co"
date: 2026-12-24
---

# STORY-011: Frontend registered-user customization gate, Tier 1 preview & exporter removal

## Value Statement
**As a** storefront buyer and workshop owner, **I want** guests to browse curated showcases while registered users unlock smooth interactive 3D map customization powered by `be` with zero client-side fabrication exporters, **so that** the public bundle cannot be used to self-print STL files or scrape upstream APIs.

## Acceptance Criteria
1. Unauthenticated visitors see the storefront and static/curated gallery previews; interactive map customization prompts sign-in or registration (`SR`/`EN`).
2. Register, login, and logout flows connect to `be` `/api/v1/auth/*` and immediately unlock interactive customization on sign-in.
3. Authenticated 3D preview renders the Tier 1 open-shell mesh from `POST /api/v1/maps/preview` inside the wooden frame, with zero direct browser calls to Overpass, OSM API 0.6 `/map`, or AWS Terrarium.
4. All fabrication exporters (`.STL`, `16-bit .PNG`, `.SVG`, workshop cut-list `.JSON`) and their UI controls are removed from `fe`.
5. `npm run build` (`tsc --noEmit && vite build`) passes cleanly and bilingual `SR`/`EN` responsive UI works on desktop and mobile.

## Task Plan (Handed off to Govern)
- [ ] `TASK-025` (`fe`): [`TASK-025-fe-registered-gate-and-preview.md`](../../../govern/active/EPIC-006-iter-1-protected-backend/TASK-025-fe-registered-gate-and-preview.md)

## Linked Governance & Outcomes
- Govern: [`GOV-005`](../../../govern/active/EPIC-006-iter-1-protected-backend/GOV-005-gate.md)
- Evolve: _TBD (`EVO-NNN`)_
