---
id: SIG-007
title: Add custom predefined icon markers (star, pin, home, heart) for homes and points of interest
type: idea
status: enriched
reported_by: "@zhy1co"
date: 2026-12-24
area: 3d-maps
domain: map-studio
actor: buyer
---

# SIG-007: Add custom predefined icon markers (star, pin, home, heart) for homes and points of interest

## What did we observe? (Problem or Idea)
Buyers ordering a custom framed 3D map often want to mark a meaningful exact spot — such as their home, birthplace, wedding venue, favorite peak, or point of interest — using a recognizable icon from a curated predefined set.

**Proposed direction:**
1. Provide a predefined set of clean, 3D-printable / CNC-friendly marker icons (e.g., **Star**, **Pin**, **Home**, **Heart**, and optionally **Mountain / Flag / Anchor / Ring**).
2. Let buyers place one or more markers directly on the 2D map selector (click/drag inside the frame viewfinder) or at the selected search result coordinates, with optional size/height and color selection.
3. Render the marker(s) accurately anchored onto the unified 3D relief surface (`sampleZ(nx, ny)`) in `Preview3D` — whether on a flat city block or a mountain slope.
4. Include marker geometry in fabrication exports:
   - **`.STL`**: watertight raised emblem/pin fused or socketed cleanly onto the relief surface (or optional separate colored piece for multi-color AMS / glued contrasting insert).
   - **`.SVG`**: dedicated vector layer (`#layer-markers`) for laser engraving or cutting contrasting wooden/acrylic tokens.
   - **`.JSON`**: marker coordinates (`lat`, `lng`), icon ID, size, and color metadata in the Workshop Job Sheet.

## Who is affected?
- **Buyers / gift shoppers** (personalizes framed maps into meaningful keepsakes and gifts for anniversaries, housewarmings, and travel memories)
- **3D printer / CNC operator** (needs printable, non-fragile icon geometry and clear placement coordinates in the job sheet)

## Why does it matter?
Personalization is one of the highest-value differentiators for custom framed maps. A small predefined icon set delivers strong emotional appeal with minimal UI complexity and repeatable physical fabrication.

## Evidence / Examples
- Common gift use cases: *"Our Home"* (house icon), *"Where We Met"* (heart icon), *"Summit Reached"* (star/flag icon), *"Exact Address"* (map pin icon).
- Builds directly on the unified DEM + OSM mesh builder (`sampleZ` surface anchoring) delivered in `EPIC-005` / `TASK-023`.

## Next Step
- [ ] Review in `02-explore/` (finalize initial icon set, decide fused vs. separate contrasting-material insert for STL/CNC, single vs. multiple markers per map, and create `STORY-NNN` / `TASK-NNN`).
