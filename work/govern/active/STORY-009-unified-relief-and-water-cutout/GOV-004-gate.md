---
id: GOV-004
title: Unified Elevation + City Layers, Natural Painted Colors & Water Cutouts
status: in-review
epic: EPIC-005
stories:
  - STORY-009
tasks:
  - TASK-023
signals:
  - SIG-004
  - SIG-005
implementer: "@zhy1co"
branch: feature/TASK-023-unified-relief-colors-water-cutout
date: 2026-12-23
---

# GOV-004: Unified Elevation + City Layers, Natural Painted Colors & Water Cutouts

## Summary of Changes
- Replaced separate Terrain/City build paths with **Option A** unified layer toggles (`Elevation`, `Water`, `Greenery`, `Roads`, `3D Buildings ≤ 4 km`) fetching DEM + OSM in parallel.
- Added **natural/thematic vertex-painted colors** (`SIG-004`) across both mountain reliefs (hypsometric elevation gradient) and urban areas (natural greenery, vivid blue water, grey roads & buildings, soft urban grey base on flat towns).
- Expanded OSM greenery tag coverage (`orchard`, `allotments`, `vineyard`, `garden`, `pitch`, `scrub`, `grassland`).
- Added **watertight water through-hole cutout** (`SIG-005`) punching lakes/rivers down to `Z = 0` with vertical manifold walls, zeroed heightmap corners, dedicated `#water-cutout` SVG path, JSON backing-sheet fabrication note, and a glossy blue preview backing plane.

## Verification Checklist
- [x] `npm run build` (`tsc --noEmit && vite build`) passes cleanly
- [ ] Live Playwright MCP verification on **Tara** (elevation + rivers/greenery + natural colors) and **Bela Crkva** (elevation + buildings + water cutout)
- [ ] PRs opened into `dev` for both `fe` and `specs`
