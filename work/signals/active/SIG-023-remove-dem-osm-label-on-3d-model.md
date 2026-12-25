---
id: SIG-023
title: Remove DEM+OSM words from the 3D map model view
type: problem
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-023: Remove DEM+OSM words from the 3D map model view

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Remove the `DEM + OSM` / technical data-source words shown on the 3D map model viewport.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (non-technical shoppers should see a clean product preview without internal data-source jargon).
- **Why does it matter:** Technical pills like `DEM + OSM` add clutter over the 3D preview and mean little to gift buyers.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"we dont eed dem+osm words on 3d map mode"*.
  - On latest `fe` (`3d6f978`), `fe/src/components/Preview3D.tsx` still renders `<span className="source-pill">{stats.sourceLabel}</span>` inside `.viewport-overlay-bottom` over the Three.js canvas using `Tier1PreviewResponse.stats.sourceLabel` returned from `be` (e.g., `Realni reljef (server)` / `DEM + OSM` / `Demo pregled`).

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
