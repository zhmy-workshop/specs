# System Test Plan — žmi_radionica (`zhmy_workshop`)

> **Status:** Living Source of Truth
> **Last Updated:** 2026-12-16

---

## 1. Testing Strategy Overview

| Layer | Scope | Tooling | Frequency | Status |
|---|---|---|---|---|
| **Static & Type Checks** | TypeScript strictness, lint, production bundle build (`tsc --noEmit && vite build`) | TypeScript, Vite | Every PR & push | **Live (`fe`)** |
| **Unit Tests** | Geometry builders, STL/PNG/SVG encoders, pricing, order state transitions | `TBD` (e.g., Vitest / backend test runner) | Every PR | **Planned** |
| **Contract Tests** | Verify `fe`, `be`, and `job-prep-service` honor schemas in `domains/*/contracts.md` | OpenAPI / JSON Schema validator | Every PR touching contracts | **Planned** |
| **Integration & E2E Tests** | Buyer checkout → Admin login → Order status → Queue dispatch → Worker output upload | `TBD` (e.g., Playwright + Docker Compose) | Release / `dev` merge | **Planned** |
| **Physical Workshop QA** | Real 3D print test (PLA), CNC 16-bit relief carve, laser/router SVG cut, solid wood frame fitment | Physical printer/CNC + calipers | Per geometry/material change (logged in `04-evolve/`) | **Live Process** |

---

## 2. Domain Test Case Links
- [`domains/map-studio/test-cases.md`](../domains/map-studio/test-cases.md)
- [`domains/web-shop/test-cases.md`](../domains/web-shop/test-cases.md)
- [`domains/admin-auth/test-cases.md`](../domains/admin-auth/test-cases.md)
- [`domains/order-management/test-cases.md`](../domains/order-management/test-cases.md)
- [`domains/job-prep-and-fabrication/test-cases.md`](../domains/job-prep-and-fabrication/test-cases.md)

---

## 3. Core End-to-End Release Scenarios
All E2E scenarios map directly to the canonical journeys in [`08-user-journeys.md`](./08-user-journeys.md).

| Scenario ID | Flow | Expected Outcome | Status |
|---|---|---|---|
| `E2E-001` | Buyer selects Tara Mountain (`20×20`, Oak, PLA Ivory) → inspects 3D preview → exports `.STL`, `.PNG`, `.SVG`, `.JSON` | Valid binary STL (`84 + N*50` bytes), 16-bit grayscale PNG, `180×180 mm` SVG, accurate job sheet JSON | **Live (`fe`)** |
| `E2E-002` | Offline / rate-limited DEM & Overpass fallback | Studio still renders deterministic procedural terrain/city with visible fallback badge and valid exports | **Live (`fe`)** |
| `E2E-003` | Buyer places Web Shop order (custom map + toy) → Admin logs in → views order | Order persists in `be`, visible in Admin UI, unauthorized requests to Admin API return `401/403` | **Planned** |
| `E2E-004` | Admin approves order for fabrication → Remote `job-prep-service` processes job | Job transitions `QUEUED → PROCESSING → READY_FOR_FABRICATION`, artifacts appear in storage & Admin UI | **Planned** |
| `E2E-005` | Workshop machine disconnects mid-job and reconnects | Job is retried idempotently without duplicate charges or corrupted output files | **Planned** |

---

## 4. Release Sign-Off Gate (`release/*` → `main`)
1. All automated CI checks pass in changed repositories.
2. Any contract change is verified across both producer and consumer repositories.
3. Living docs (`system/` and `domains/`) are updated to reflect the release.
4. For fabrication engine changes, physical test checks are logged in `04-evolve/`.
