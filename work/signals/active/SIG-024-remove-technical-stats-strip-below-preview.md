---
id: SIG-024
title: Remove technical stats strip below map preview (dimensions, triangles, elevation)
type: problem
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-024: Remove technical stats strip below map preview (dimensions, triangles, elevation)

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Remove the technical details stats strip below the map preview (`dimensions`, `triangles`, `nadmorska visina` / elevation, and city object counts).

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (cleaner, less technical shopping/configuration UI).
- **Why does it matter:** Buyers do not need raw mesh metrics like triangle counts, elevation bounds, or print-dimension readouts directly underneath the preview; removing them simplifies the configurator layout.
- **Evidence / Examples:**
  - App feedback (2026-12-24 / clarified 2026-12-25): *"we do not need details below 2d map (fimensions triangles,nadmorska visina"* → *"nothing cutoff;yes stats strip"*.
  - On latest `fe` (`3d6f978`), `fe/src/components/Preview3D.tsx` still renders `.model-stats-grid` beneath the 3D canvas displaying `Dimenzija umetka` (`frame.innerWidthMm × frame.innerHeightMm mm`), `Trouglovi (pregled)` (`stats.previewTriangles`), and `Nadmorska visina` / `Zgrade / Ulice`.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
