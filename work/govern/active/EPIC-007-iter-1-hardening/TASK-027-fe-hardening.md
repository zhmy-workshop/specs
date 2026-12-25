---
id: TASK-027
type: task
title: Guard preview decoder, proxy place search via be & render Preview3D on demand
status: planned
story: STORY-013
epic: EPIC-007
domain: map-studio
repo: fe
components:
  - src/services/previewDecoder.ts
  - src/services/geocoder.ts
  - src/services/api.ts
  - src/components/Preview3D.tsx
  - src/App.tsx
branch: feature/TASK-027-fe-decoder-search-ondemand
assignee: "@zhy1co"
date: 2026-12-25
---

# TASK-027: Guard preview decoder, proxy place search via be & render Preview3D on demand

## Acceptance Criteria (ACs)
- [ ] `AC-1` (`SIG-028`): `previewDecoder.ts` catches malformed base64 and rejects non-finite floats (`NaN`/`Infinity`) cleanly, surfacing the localized error banner in `Preview3D`.
- [ ] `AC-2` (`SIG-030`): `geocoder.ts` (`searchPlace`) calls `be` `GET /api/v1/maps/search?q=...` with zero direct browser calls to `nominatim.openstreetmap.org`.
- [ ] `AC-3` (`SIG-034`): `Preview3D.tsx` renders on demand (on `OrbitControls` `change`/damping settle, resize, and prop updates) instead of an unconditional `requestAnimationFrame` loop.
- [ ] `AC-4`: `npm run build` passes cleanly and bundle hygiene scan confirms 0 matches for `nominatim.openstreetmap.org` as well as Overpass/DEM/exporters.

## Verification Steps
- [ ] All ACs above verified
- [ ] `npm run build` and bundle hygiene scan pass cleanly
- [ ] PR opened into `dev` and linked in `GOV-006-gate.md`
