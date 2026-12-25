---
id: SIG-034
title: Render Preview3D on demand instead of continuous requestAnimationFrame loop
type: idea
status: explored
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-034: Render Preview3D on demand instead of continuous requestAnimationFrame loop

## 1. Captured Observation (Problem or Idea)
`fe/src/components/Preview3D.tsx` (`3d6f978`) runs a continuous `requestAnimationFrame` loop rendering `1024 × 1024` `PCFSoftShadowMap` shadows every frame even when the camera, controls, and 3D model are completely idle. Switching to on-demand rendering (re-rendering on `OrbitControls` `change`/damping settle, resize, and model/setting updates) avoids wasting CPU/GPU resources.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (better battery life and cooler/smoother experience on mobile phones and laptops) and developers/QA (prevents main-thread saturation in software WebGL / headless Playwright E2E tests).
- **Why does it matter:** Eliminating idle full-scene shadow renders dramatically reduces power draw on buyer devices and makes automated browser E2E testing fast and reliable.
- **Evidence / Examples:**
  - `fe/src/components/Preview3D.tsx` (`3d6f978`): `tick()` calls `requestAnimationFrame(tick); controls.update(); renderer.render(scene, camera);` unconditionally on every frame.
  - Observed during local Playwright E2E run (2026-12-25): multi-step studio tests (`TC-E2E-002..005`, `TC-E2E-009..016`) timed out at 90 s under headless software WebGL due to continuous CPU rendering.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
