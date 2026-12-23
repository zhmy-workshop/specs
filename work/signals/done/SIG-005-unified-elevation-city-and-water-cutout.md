---
id: SIG-005
title: Combine real DEM elevation with city features and cut water through for glossy backing layer
type: idea
status: explored
promoted_to: EPIC-005
reported_by: "@zhy1co"
date: 2026-12-23
area: 3d-maps
---

# SIG-005: Combine real DEM elevation with city features and cut water through for glossy backing layer

## What did we observe? (Problem or Idea)
Currently Terrain and City are separate modes: mountain reliefs lack OSM rivers/roads/greenery, and city models sit on a flat slab without real elevation. Additionally, water bodies are rendered as raised matte pads instead of optional physical through-holes where a glossy acrylic, foil, or epoxy backing sheet can sit underneath.

## Who is affected?
- Buyers / gift shoppers (dramatically richer 3D framed previews showing real hills + city buildings + glossy water)
- 3D printer / CNC operator (ready-to-assemble watertight cutout STL + dedicated `#water-cutout` SVG vector path for glossy inserts)

## Why does it matter?
Combining elevation and OSM layers via unified toggles (Option A) lets a single studio produce both regional mountain reliefs with rivers/roads and hilly cities with solid anchored buildings, while physical water cutouts unlock premium multi-material craftsmanship.

## Next Step
- [x] Review and promote to `02-explore/` — promoted to `EPIC-005` / `STORY-009` / `TASK-023` (`GOV-004`)
