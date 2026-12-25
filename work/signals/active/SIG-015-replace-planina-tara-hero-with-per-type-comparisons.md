---
id: SIG-015
title: Replace Planina Tara hero 2D picture with side-by-side comparison per map type
type: idea
status: enriched
domain: web-shop
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-015: Replace Planina Tara hero 2D picture with side-by-side comparison per map type

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Remove the `"Planina Tara"` 2D model picture from the hero section and add **1 example per map type** (terrain and city), showing the **2D map next to the generated 3D model** (side-by-side comparison), with room to add a **3rd real picture of the finished product** later on. Keep `Planina Tara` as a studio map preset.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (immediately sees what both terrain and city maps look like before and after 3D generation, and later as real framed products).
- **Why does it matter:** A single stylized Tara illustration does not demonstrate both product types or clearly communicate the 2D-map-to-3D-relief transformation.
- **Evidence / Examples:**
  - App feedback (2026-12-24 / clarified 2026-12-25): *"Remove planina tara example, and add 1 example per type (comparison map vs generated) later on to add third real picture of product"* → *"planina tara 2dmodel picture and yes, one next to another"*.
  - `fe/src/components/HeroBanner.tsx` (`fe` `3d6f978`) currently renders a hardcoded inline SVG card labeled `PLANINA TARA` and also still displays removed-exporter chips (`STL · 270×270 mm`, `16-bit CNC PNG`, `SVG Layers`) even after `TASK-025` removed public exporters.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
