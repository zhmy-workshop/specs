---
id: SIG-025
title: Movement hint (right click for rotation) should not cover the 3D model
type: problem
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-025: Movement hint (right click for rotation) should not cover the 3D model

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): The info/hint for movement (e.g., right-click for rotation) currently sits over and covers the 3D model and should be moved so it does not obstruct the preview.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (can inspect the entire framed 3D model unobstructed).
- **Why does it matter:** Overlaying control instructions directly on top of the 3D canvas blocks part of the map and frame being evaluated.
- **Evidence / Examples:**
  - App feedback (2026-12-24 / clarified 2026-12-25): *"Info for movement (right click for rotation) should not cover 3d"* → *"yes, it is over 3d model"*.
  - On latest `fe` (`3d6f978`), `fe/src/components/Preview3D.tsx` still positions `.viewport-overlay-bottom` (`t.previewHint`: *"Prevuci za rotaciju · Skrol za zum · Desni klik za pomeranje"*) directly on top of the Three.js canvas, obstructing the lower edge of the 3D model.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
