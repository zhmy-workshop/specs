---
id: SIG-017
title: Add button to manually select a building/object when address is not found
type: idea
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-017: Add button to manually select a building/object when address is not found

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): User should be able to click a button and then have the option to manually select a building/object if the address is not found.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (still able to pick and highlight the right building even when geocoding/OSM address data is incomplete).
- **Why does it matter:** Many Serbian residential streets and newer buildings lack complete house-number tags in OpenStreetMap, so a manual click/select fallback keeps the personalization flow (`SIG-016`) reliable.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"User should be able to click on button and than have option to manually select building/object if addres is not found"*.
  - `fe/src/components/MapSelector.tsx` and `fe/src/components/Preview3D.tsx` currently have no interactive object-picking mode.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
