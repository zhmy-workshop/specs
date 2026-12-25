---
id: SIG-022
title: Show snapshot of the 3D model in order details
type: idea
status: enriched
domain: order-management
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-022: Show snapshot of the 3D model in order details

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): In order details, the user should be able to see a snapshot of the 3D model of the ordered product.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (visually confirms the exact custom 3D map they ordered) and workshop `operator` (cross-checks the expected appearance during production).
- **Why does it matter:** Custom 3D maps are unique per user selection; showing a saved snapshot image inside order details prevents confusion and builds trust after checkout.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"In order details to be able to see snapshot of 3d model of ordered produc"*.
  - `fe/src/App.tsx` (`handleAddToOrder`) and `fe/src/components/OrderDrawer.tsx` (`OrderItem`) in `fe` `3d6f978` capture text metadata only and do not capture a Three.js canvas snapshot (e.g., `renderer.domElement.toDataURL(...)`) from `fe/src/components/Preview3D.tsx`.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
