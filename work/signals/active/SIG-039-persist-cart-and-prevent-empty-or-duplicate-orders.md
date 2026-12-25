---
id: SIG-039
title: Persist shopping cart across reloads and prevent empty-layer or duplicate orders
type: problem
status: enriched
domain: web-shop
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-039: Persist shopping cart across reloads and prevent empty-layer or duplicate orders

## 1. Captured Observation (Problem or Idea)
Three business-flow resilience gaps exist in the current `fe` cart/order flow:
1. **Cart wiped silently on reload:** Refreshing the browser (`F5`) clears all added custom maps from memory (`OrderDrawer` badge resets to `0`).
2. **Duplicate adds & stale debounced price:** Rapidly double-clicking *Dodaj u porudžbinu* adds duplicate items; changing frame/wood during the 350 ms preview debounce can capture the previous `previewModel.estimatedPriceRsd`.
3. **All-layers-OFF blank order:** Turning all 5 map layers OFF still allows adding a blank-slab order at full price.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (avoids losing configured gifts on accidental refresh or ordering a blank/duplicate map) and workshop `operator` (fewer mistaken orders).
- **Why does it matter:** Persisting non-PII cart items and validating non-empty layers + fresh pricing protects conversion and prevents avoidable order errors.
- **Evidence / Examples:**
  - Live audit test `TC-UX-005` (`qa/tests/e2e-audit/ux-a11y-cost-audit.spec.ts`): `orderBadgeAfterReloadCount = 0` immediately after `page.reload()`.
  - Documented alongside `TC-BIZ-003` and `TC-BIZ-004` in local QA suite `test-cases/08-business-finops-ux-break-tests.md`.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
