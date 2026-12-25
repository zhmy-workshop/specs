---
id: SIG-028
title: Guard 3D preview decoder against corrupted base64 or non-finite floats
type: problem
status: explored
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-028: Guard 3D preview decoder against corrupted base64 or non-finite floats

## 1. Captured Observation (Problem or Idea)
In `fe/src/services/previewDecoder.ts`, `decodeBase64Float32` calls `window.atob` without error handling and does not validate that decoded `Float32Array` values are finite (`Number.isFinite`). If `be` or a proxy ever returns malformed base64 text or `NaN`/`Infinity` values, decoding throws a raw `DOMException` or passes invalid buffers into Three.js instead of showing a friendly localized error message.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (sees a clean retryable error instead of a broken/blank 3D preview or uncaught exception).
- **Why does it matter:** Hardening client-side binary decoding improves resilience against transient proxy truncation, partial payloads, or malformed responses.
- **Evidence / Examples:**
  - Spotted during test-case authoring against `fe` `3d6f978` (`fe/src/services/previewDecoder.ts`).
  - Covered by unit test case `TC-UNIT-013` in local QA suite `test-cases/01-unit-tests.md`.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
