---
id: GOV-003
title: Edge-to-edge city viewfinder limit (~4 km) and aligned OSM projection bounds
status: in-review
epic: EPIC-001
stories:
  - STORY-008
tasks:
  - TASK-022
signals:
  - SIG-003
implementer: "@zhy1co"
branch: feature/TASK-022-city-viewfinder-limit
date: 2026-12-23
---

# GOV-003: Edge-to-edge city viewfinder limit (~4 km) and aligned OSM projection bounds

## Root Causes Addressed (`SIG-003`)
1. Overpass clamped queries to hardcoded `0.025° × 0.035°` (~2.8 km at 44.9° N) while projecting features against the full unclamped viewfinder `bounds`.
2. OSM API 0.6 `/map` fallback clamped even tighter (`0.012° × 0.016°`, ~1.3 km) while projecting against the full unclamped `bounds`, shrinking cities to ~30% of the frame width.
3. `MapSelector.tsx` had no `minZoom` cap in City mode and did not auto-zoom when switching from Terrain → City; `cityTooWide` only checked width.

## Summary of Changes
- **`fe/src/components/MapSelector.tsx`:** Added `MAX_CITY_SPAN_KM = 4.0`, `TERRAIN_MIN_ZOOM = 2`, `computeCityMinZoom(map, box)`, and `syncCityZoomLimit` (using `modeRef`). Dynamically enforces `minZoom` in City mode for both width and height, auto-zooms when switching from Terrain → City, adjusts `pickResult` zoom in City mode, and checks `Math.max(dims.widthKm, dims.heightKm) > 4.2` for `cityTooWide`.
- **`fe/src/services/overpass.ts`:** Added latitude-aware `clampBoundsToMaxKm(bounds, maxSpanKm)`, updated Overpass clamp to `4.5 km`, and projected/returned `qBounds` in both Overpass and `fetchFromOsmMapApi`.

## Key Technical / Fabrication Decisions
- **Dynamic Leaflet `minZoom`:** Uses `Math.ceil(Math.log2((maxSidePx * 156.54303392 * cosLat) / 4.0))` clamped to `[2, 18]` so the viewfinder stays `<= 4.0 km` across all frame sizes (`180×180` to `460×360 mm`) and latitudes.
- **4.5 km latitude-aware Overpass window:** Ensures selections up to `4.0 km` in either dimension are fetched completely without clipping.
- **Projecting against `qBounds` on fallback:** Keeps OSM `/api/0.6/map` safely below its 50,000-node limit while preventing miniature center clusters inside the frame.

## Files Touched
- `fe/src/components/MapSelector.tsx`
- `fe/src/services/overpass.ts`

## Verification Checklist (Definition of Done)
- [x] `npm run build` (`tsc --noEmit && vite build`) passes with 0 errors
- [ ] Exported STL / PNG / SVG checked for dimensions & validity — geometry builders unchanged; verify city fill edge-to-edge in browser after merge
- [ ] PR opened into `dev` for both `fe` and `specs`
- [ ] Linked to `EVO-002` or follow-up Evolve entry after real-world check on Bela Crkva (`460 × 360 mm` frame)
