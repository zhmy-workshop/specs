---
id: TASK-022
type: task
title: Enforce ~4 km city viewfinder limit and align OSM projection bounds
status: in-review
story: STORY-008
epic: EPIC-001
domain: map-studio
repo: fe
components:
  - src/components/MapSelector.tsx
  - src/services/overpass.ts
branch: feature/TASK-022-city-viewfinder-limit
assignee: "@zhy1co"
date: 2026-12-23
---

# TASK-022: Enforce ~4 km city viewfinder limit and align OSM projection bounds

## Implementation Plan
1. In `src/components/MapSelector.tsx`:
   - Add `MAX_CITY_SPAN_KM = 4.0`, `TERRAIN_MIN_ZOOM = 2`, and `computeCityMinZoom(map, box)` computing the minimum Leaflet zoom level from the viewfinder pixel dimensions and current center latitude.
   - Add `syncCityZoomLimit` (using `modeRef` so Leaflet listeners stay bound once without stale closures) to set/enforce `minZoom` in City mode, auto-zoom in when switching from Terrain → City, and restore `TERRAIN_MIN_ZOOM` in Terrain mode.
   - Guard against zoom loops by updating `minZoom` only when changed and zooming only when `map.getZoom() < nextMinZoom`.
   - Use `Math.max(15, computeCityMinZoom(map, box))` when picking a geocoded result in City mode.
   - Check both width and height in `cityTooWide` (`Math.max(dims.widthKm, dims.heightKm) > 4.2`).
2. In `src/services/overpass.ts`:
   - Add `clampBoundsToMaxKm(bounds, maxSpanKm)` for latitude-aware bounding-box clamping.
   - Replace the hardcoded `0.025° × 0.035°` (~2.8 km) Overpass clamp in `fetchCityData` with `clampBoundsToMaxKm(bounds, 4.5)`.
   - Project fetched features against `qBounds` and return `bounds: qBounds` in both Overpass and `fetchFromOsmMapApi` so reliefs always fill the wooden frame edge-to-edge (no miniature center patch).

## Acceptance Criteria (ACs)
- [x] `AC-1`: City mode dynamically sets Leaflet `minZoom` based on active frame insert dimensions and latitude to keep selection width and height `<= ~4 km`, and auto-zooms when switching from Terrain → City.
- [x] `AC-2`: Overpass queries use a latitude-aware `4.5 km` window and project/return `qBounds` instead of unclamped `bounds`.
- [x] `AC-3`: OSM API 0.6 `/map` fallback keeps the `0.012° × 0.016°` node-limit clamp while projecting features against `qBounds` and returning `bounds: qBounds`.
- [x] `AC-4`: `npm run build` (`tsc --noEmit && vite build`) passes cleanly with 0 errors.

## Verification Steps
- [x] All ACs above implemented and code-checked
- [x] Automated build / typecheck passes (`npm.cmd --prefix fe run build`)
- [ ] PR opened into `dev` and linked in `GOV-003-gate.md`
