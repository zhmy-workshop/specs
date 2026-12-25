---
id: SIG-014
title: Website should be properly scaled for mobile devices
type: problem
status: enriched
domain: web-shop
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-014: Website should be properly scaled for mobile devices

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): The website should be properly scaled and usable on mobile screens across both the storefront and the Map Studio.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (shoppers browsing and configuring custom framed maps on mobile phones).
- **Why does it matter:** Poor mobile scaling, cramped controls, or horizontal overflow degrades usability and blocks orders from mobile visitors.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"Web site soould be properly scaled for mobiles"*.
  - Needs responsive audit across `fe` components (`Header`, `HeroBanner`, `MapSelector`, `Preview3D`, `ConfigPanel`, `ExportPanel`, `OrderDrawer`) during Explore.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
