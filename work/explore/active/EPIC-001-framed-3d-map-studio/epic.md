---
id: EPIC-001
title: Framed 3D Printed & CNC Map Studio (MVP)
status: in-progress
source_signals:
  - SIG-001
  - SIG-002
  - SIG-003
owner: "@zhy1co"
date: 2026-12-16
---

# EPIC-001: Framed 3D Printed & CNC Map Studio (MVP)

## Goal
Enable any buyer on **žmi_radionica** to select an area on a real map, preview it inside a handcrafted solid wood frame in 3D, and let the workshop export millimeter-accurate files for 3D printing (STL) and CNC/laser fabrication (16-bit PNG heightmap, layered SVG, JSON job sheet).

## Stories & Tasks

### STORY-001: Interactive Area Selection & Dual Map Data
**As a** buyer, **I want** to search any place or pan/zoom a map inside a frame-matched viewfinder, **so that** I can frame my exact mountain or city neighborhood.

- [x] `TASK-001`: Leaflet interactive map with Nominatim place search & Serbian presets (Tara, Beograd, Kopaonik, Novi Sad, Uvac, Durmitor)
- [x] `TASK-002`: Aspect-ratio-locked viewfinder matched to wooden frame insert dimensions (`180×180`, `270×270`, `370×270`, `460×360 mm`)
- [x] `TASK-003`: Real DEM elevation tile pipeline (AWS Terrarium) with bilinear resampling, smoothing & procedural fallback
- [x] `TASK-004`: OpenStreetMap Overpass pipeline for city buildings, roads, water & parks with procedural fallback

### STORY-002: Live 3D Framed Preview & Bilingual Storefront
**As a** buyer, **I want** to inspect my 3D relief inside oak/walnut/ash frames with custom plaque engraving and see RSD/EUR pricing, **so that** I am confident before ordering.

- [x] `TASK-005`: Three.js interactive orbit viewport with mitered wooden frame & live engraved plaque canvas texture
- [x] `TASK-006`: Bilingual `SR` (Latinica) / `EN` switcher, `RSD` / `EUR` currency toggle, and Order Summary drawer

### STORY-003: Fabrication Exports (3D Printer & CNC)
**As a** workshop operator, **I want** one-click millimeter-accurate fabrication exports, **so that** I can go straight to Bambu Studio / PrusaSlicer / Vectric Aspire / LightBurn.

- [x] `TASK-007`: Watertight Z-up Binary `.STL` generator in physical millimeters
- [x] `TASK-008`: True 16-bit Grayscale `.PNG` heightmap encoder for stair-step-free CNC relief carving
- [x] `TASK-009`: True-millimeter layered `.SVG` exporter (Marching Squares terrain contours + separated city vector layers)
- [x] `TASK-010`: Workshop Job Sheet `.JSON` exporter (wood frame cut list, rabbet clearance, bounds, material)

### STORY-004: Workshop Fabrication Refinements (Next Up — Open for Collaborators!)
**As a** workshop operator, **I want** physical print/CNC polish features based on real test pieces, **so that** production is repeatable and fast.

- [ ] `TASK-011`: Add optional `.DXF` export for direct CAD/CAM router workflows
- [ ] `TASK-012`: Add multi-color AMS / filament-swap height band preview (e.g., water blue → valley green → snow peak white)
- [ ] `TASK-013`: Add optional STL chamfered edge / alignment lip for tighter wood frame rabbet seating
- [ ] `TASK-014`: Server-side order submission (email / Viber / webhook + saved STL job spec)

### STORY-007: Reliable Real City Data When Overpass Is Down
**As a** buyer, **I want** real OSM buildings/roads in city mode even when Overpass mirrors fail, **so that** my framed city preview and exports match the real place.

- [x] `TASK-021`: Add `overpass.private.coffee` mirror, `Accept: application/json`, lighter `out tags geom`, smaller Overpass bbox clamp (`0.025 × 0.035°`), and an OSM API 0.6 `/map` JSON fallback (clamped `0.012 × 0.016°`, 25 s timeout) before the procedural fallback.

**Acceptance Criteria**
- [x] City mode shows real OSM data when all Overpass mirrors fail
- [x] Procedural fallback only appears when OSM API also fails
- [x] `npm run build` (`tsc --noEmit && vite build`) passes cleanly

### STORY-008: Edge-to-Edge City Viewfinder & Aligned OSM Bounds
**As a** buyer and workshop operator, **I want** city mode to cap the viewfinder around ~4 km and project fetched OSM data against the effective query bounds, **so that** the 3D relief fills the wooden frame edge-to-edge without empty margins.

- [x] `TASK-022` (`fe`): Enforce dynamic Leaflet `minZoom` in City mode (`MAX_CITY_SPAN_KM = 4.0`), switch Overpass clamping to a latitude-aware `4.5 km` window (`clampBoundsToMaxKm`), and project/return `qBounds` for both Overpass and OSM API 0.6 fallback.

**Acceptance Criteria**
- [x] City mode dynamically caps viewfinder width and height to ~4 km and auto-zooms when switching from Terrain mode
- [x] Overpass fetches a latitude-aware `<= 4.5 km` window and projects features against `qBounds` (no silent center-patch shrink)
- [x] OSM API 0.6 fallback projects features against `qBounds` and returns `bounds: qBounds`
- [x] `npm run build` (`tsc --noEmit && vite build`) passes cleanly

## Linked Governance & Outcomes
- Govern: [`GOV-001`](../../../govern/done/GOV-001-map-studio-mvp/gov.md) · [`GOV-002`](../../../govern/done/GOV-002-osm-city-fallback/gov.md) · [`GOV-003`](../../../govern/active/STORY-008-city-viewfinder-limit/GOV-003-gate.md)
- Evolve: [`EVO-001`](../../../evolve/active/EVO-001-map-studio-v1.md) · [`EVO-002`](../../../evolve/active/EVO-002-city-data-reliability.md)
