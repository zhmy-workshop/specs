---
id: SIG-026
title: Rename "material" label to "color" for natural colors vs. one color option
type: problem
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-026: Rename "material" label to "color" for natural colors vs. one color option

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Where the app offers choosing between **natural colors** and **"one material"**, rename the **"material"** label to **"color"** — i.e., **natural colors** vs. **one color** (not "one material"). Kept as a separate signal from `SIG-004`.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (understands they are choosing between natural multi-color painting and a single color rather than a different physical material).
- **Why does it matter:** Clearer, buyer-friendly terminology avoids confusion between the physical fabrication material (`3D PLA` / `CNC`) and the visual color mode.
- **Evidence / Examples:**
  - App feedback (2026-12-24 / clarified 2026-12-25): *"Colors option should be natural colors an one color (not one material)"* → *"signal16.there is option to choose between natural color and one material that label material should be renamed to color"*.
  - On latest `fe` (`3d6f978`), `fe/src/components/ConfigPanel.tsx` (`colorStyle === 'material'`) and `fe/src/i18n/translations.ts` (`colorStyleMaterial`) currently display `"Jedan materijal"` (`SR`) / `"Single Material"` (`EN`) next to `"Prirodne boje"` / `"Natural Colors"` instead of `"Jedna boja"` / `"One Color"`.
  - Separate companion signal to `SIG-004` (which describes the thematic natural color palette for water, city, greenery, and mountains).

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
