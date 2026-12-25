---
id: SIG-016
title: Add address field to color a specific house/building on the map
type: idea
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-016: Add address field to color a specific house/building on the map

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Add an input field for a house/building address so that the matched building can be colored in a chosen highlight color (`red`, `yellow`, `purple`, `black`, `white`).

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (personalizes a city map by highlighting a home or meaningful building) and workshop `operator` (uses the selected building and highlight color during multi-color printing or painting).
- **Why does it matter:** Highlighting a specific address ("our house", a wedding venue, an office) turns a city relief into a personalized gift. Pairs with manual selection fallback (`SIG-017`) when an address is missing from OSM.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"Add field for house/building adress so it can be colored (red,yellow,purple,black,white)"*.
  - `fe/src/types/map.ts` and `fe/src/components/MapSelector.tsx` currently have no house/building address highlight field or accent color picker.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
