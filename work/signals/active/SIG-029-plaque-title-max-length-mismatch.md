---
id: SIG-029
title: Align plaque title and subtitle max lengths between UI input, 3D canvas, and backend
type: problem
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-029: Align plaque title and subtitle max lengths between UI input, 3D canvas, and backend

## 1. Captured Observation (Problem or Idea)
The plaque engraving length limits are inconsistent across **3 places** in `fe` and `be`:
- `fe/src/components/ConfigPanel.tsx`: `plaqueTitle` `maxLength={32}`, `plaqueSubtitle` `maxLength={48}`.
- `fe/src/components/Preview3D.tsx` (`createPlaqueTexture`): slices `title` to `42` chars and `subtitle` to `56` chars.
- `be/src/routes/maps.ts` (`mapRequestSchema`): allows `plaqueTitle` up to `80` chars and `plaqueSubtitle` up to `120` chars.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (consistent engraving preview vs. input limit) and workshop `operator` (guarantees preset names and custom engravings won't be silently truncated inconsistently between UI, preview, and fabrication job sheets).
- **Why does it matter:** A single shared limit across `ConfigPanel.tsx`, `Preview3D.tsx`, and `be` validation avoids edge-case truncation bugs (e.g., long preset titles vs. user-typed titles).
- **Evidence / Examples:**
  - Verified against `fe` `3d6f978` (`fe/src/components/ConfigPanel.tsx`, `fe/src/components/Preview3D.tsx`) and `be` `f8b2de5` (`be/src/routes/maps.ts`).
  - Covered by unit test case `TC-UNIT-016` in local QA suite `test-cases/01-unit-tests.md`.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
