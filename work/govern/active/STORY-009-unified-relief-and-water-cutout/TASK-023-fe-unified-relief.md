---
id: TASK-023
type: task
title: Implement unified DEM+OSM layers, natural colors, and watertight water cutout
status: in-review
story: STORY-009
epic: EPIC-005
domain: map-studio
repo: fe
components:
  - src/types/map.ts
  - src/services/overpass.ts
  - src/engine/meshBuilder.ts
  - src/engine/svgExporter.ts
  - src/engine/specExporter.ts
  - src/components/MapSelector.tsx
  - src/components/Preview3D.tsx
  - src/components/ConfigPanel.tsx
  - src/i18n/translations.ts
  - src/index.css
  - src/App.tsx
branch: feature/TASK-023-unified-relief-colors-water-cutout
assignee: "@zhy1co"
date: 2026-12-23
---

# TASK-023: Implement unified DEM+OSM layers, natural colors, and watertight water cutout

## Implementation Plan
1. Add `MapLayers`, `ColorStyle`, and `waterCutout` to `FabricationSettings`.
2. Expand OSM greenery tags (`orchard`, `allotments`, `vineyard`, `garden`, `pitch`, `scrub`, `grassland`) and add `fetchMapFeatures(bounds, options)` supporting lightweight regional overlays (`<= 25 km`, no fake procedural city blocks) alongside full city fetching (`<= 4.5 km`).
3. Implement `buildUnifiedMapMeshes` in `meshBuilder.ts`:
   - Bilinear `sampleZ(nx, ny)` over DEM elevation with flat-town relief damping when `layers.buildings` is ON.
   - Rasterize water cell mask & greenery vertex mask with bounding-box prechecks.
   - Emit watertight `baseGeometry` with vertex colors (hypsometric mountain gradient + green parks/forests + soft urban grey blend on flat towns) and vertical cutout walls down to `Z = 0` for skipped water cells when `waterCutout` is enabled.
   - Zero cutout corners in `normalizedHeights` for 16-bit PNG export.
   - Sloped closed road/water ribbons (`createSlopedRoadRibbon`) and hillside-anchored building foundations (`minZ - 0.6` to `maxZ + hMm`).
4. Add glossy blue backing plane at `Z = 0.08 mm` in `Preview3D.tsx` when `waterCutout` is active, plus a quick **Natural Colors** toolbar toggle.
5. Update `ConfigPanel.tsx`, `MapSelector.tsx`, `translations.ts`, `index.css`, `svgExporter.ts` (`#water-cutout` layer), `specExporter.ts`, and `App.tsx` (parallel `Promise.all` fetch).

## Acceptance Criteria (ACs)
- [x] `AC-1`: Option A layer toggles (`Elevation`, `Water`, `Greenery`, `Roads`, `3D Buildings ≤ 4 km`) work together in any combination with parallel DEM + OSM fetching.
- [x] `AC-2`: Natural Colors preview paints elevation gradients, natural green parks/orchards/forests/pitches, vivid blue water, grey roads, and grey buildings; Single Material toggle preserves monochrome PLA/CNC preview.
- [x] `AC-3`: Water Cutout punches watertight holes through `baseGeometry` to `Z = 0` with outward vertical walls, reveals a glossy blue backing sheet in `Preview3D`, zeroes cutout corners in 16-bit PNG, and emits `<g id="water-cutout">` in SVG export.
- [x] `AC-4`: `npm run build` passes cleanly with 0 TypeScript/Vite errors.
