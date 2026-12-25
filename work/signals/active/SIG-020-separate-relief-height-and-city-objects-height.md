---
id: SIG-020
title: Separate relief height and city objects height into distinct options
type: idea
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-020: Separate relief height and city objects height into distinct options

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Relief height and city objects height should be separate, independent options.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` and workshop `operator` (need independent control over terrain elevation relief vs. extruded city object heights).
- **Why does it matter:** Decoupling the two height settings makes the configurator clearer and gives precise visual and printability control over terrain relief and city objects independently.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"Relief height and city objects height should be separate options"*.
  - `fe/src/components/ConfigPanel.tsx` currently exposes a single shared `maxReliefHeightMm` slider in both modes, while `buildingScale` only scales buildings proportionally in city mode.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
