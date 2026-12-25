---
id: STORY-013
type: story
title: Frontend decoder guard, backend place search proxy & on-demand 3D rendering
status: ready
signals:
  - SIG-028
  - SIG-030
  - SIG-034
epic: EPIC-007
iteration: 1
tasks:
  - TASK-027
domains:
  - map-studio
repos:
  - fe
journeys:
  - UJ-001
actor: buyer
living_docs:
  - domains/map-studio/requirements.md
  - domains/map-studio/design.md
owner: "@zhy1co"
date: 2026-12-25
---

# STORY-013: Frontend decoder guard, backend place search proxy & on-demand 3D rendering

## Value Statement
**As a** buyer using the 3D Map Studio on desktop or mobile, **I want** corrupted preview payloads handled gracefully, place searches routed privately through `be`, and the 3D viewport rendered on demand instead of spinning the GPU constantly, **so that** the app is resilient, privacy-respecting, and battery-friendly.

## Acceptance Criteria
1. `previewDecoder.ts` catches malformed base64 and rejects non-finite floats (`NaN`/`Infinity`), surfacing a localized error message in `Preview3D`.
2. `geocoder.ts` (`searchPlace`) calls `be` `GET /api/v1/maps/search?q=...` with zero direct browser calls to `nominatim.openstreetmap.org`.
3. `Preview3D.tsx` renders on demand (on `OrbitControls` `change`/damping settle, resize, and prop updates) instead of an unconditional `requestAnimationFrame` loop.
4. `npm run build` passes cleanly and bundle hygiene scan reports 0 matches for `nominatim.openstreetmap.org`, Overpass, DEM, or exporters.

## Task Plan (Handed off to Govern)
- [ ] `TASK-027` (`fe`): [`TASK-027-fe-hardening.md`](../../../govern/active/EPIC-007-iter-1-hardening/TASK-027-fe-hardening.md)

## Linked Governance & Outcomes
- Govern: [`GOV-006`](../../../govern/active/EPIC-007-iter-1-hardening/GOV-006-gate.md)
- Evolve: _TBD (`EVO-NNN`)_
