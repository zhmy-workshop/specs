---
id: EPIC-005
type: epic
title: Unified Elevation + City Layers, Natural Painted Colors & Water Cutouts
status: ready
signals:
  - SIG-004
  - SIG-005
domain: map-studio
repos:
  - fe
actor: buyer
journey: configure-map
living_docs:
  - domains/map-studio/requirements.md
  - domains/map-studio/design.md
  - domains/map-studio/test-cases.md
owner: "@zhy1co"
date: 2026-12-23
---

# EPIC-005: Unified Elevation + City Layers, Natural Painted Colors & Water Cutouts

## Goal
Unify Terrain DEM elevation and OpenStreetMap city features into a single composable **Option A** layer system (`Elevation`, `Water & Rivers`, `Greenery`, `Roads`, `3D Buildings ≤ 4 km`), add **natural/thematic vertex-painted coloring** (`SIG-004`) across both mountains and cities, and support **watertight physical water through-hole cutouts** (`SIG-005`) so makers can place a glossy acrylic, foil, or epoxy backing sheet beneath lakes and rivers.

## User Journeys & E2E Test Focus
- `UJ-001` (`configure-map`): Buyers toggle elevation + OSM layers freely, switch between Natural Painted and Single Material previews, and preview glossy water cutouts.
- `UJ-002` (`export-fabrication-files`): Operators export watertight STL solids with vertical cutout walls, 16-bit PNG heightmaps with zeroed water cutout regions, and layered SVGs with a dedicated `#water-cutout` vector path.

## Rolling-Wave Iteration Roadmap

| Iteration | Demo / Review Goal | Stories | Status | Depends On |
|---|---|---|---|---|
| **Iteration 1** | Unified Option A layer builder, natural vertex painting, expanded greenery tags, and watertight water cutout + glossy backing preview | `STORY-009` (`TASK-023`) | `ready` | — |
| **Iteration 2** | *TBD — AMS filament-swap height-band legend & per-layer CNC depth offsets after physical test prints* | `TBD` | `draft` | Iteration 1 review |

### STORY-009: Unified Map Layers, Natural Colors & Water Through-Hole Cutout
- [x] `TASK-023` (`fe`): Implement `buildUnifiedMapMeshes`, parallel DEM+OSM fetching, Option A layer toggles, `ColorStyle` (`natural` | `material`), expanded OSM greenery tags (`orchard`, `allotments`, `vineyard`, `garden`, `pitch`, `scrub`, `grassland`), watertight water through-hole cutout + glossy preview backing sheet, and `#water-cutout` SVG export.

## Linked Governance & Outcomes
- Govern: [`GOV-004`](../../../govern/active/STORY-009-unified-relief-and-water-cutout/GOV-004-gate.md)
- Evolve: [`EVO-001`](../../../evolve/active/EVO-001-map-studio-v1.md)
