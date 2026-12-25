---
id: SIG-033
title: Fix be test timeout in maps.test.ts and Node 22 scrypt assertion in auth.test.ts
type: problem
status: explored
domain: map-studio
actor: operator
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-033: Fix be test timeout in maps.test.ts and Node 22 scrypt assertion in auth.test.ts

## 1. Captured Observation (Problem or Idea)
Two test reliability/portability issues were found in `zhmy-workshop/be` (`f8b2de5`):
1. The first test in `be/tests/maps.test.ts` exceeded Vitest's default `5000 ms` timeout (took `8757 ms` locally on Windows) because `setupAppWithUsers` synchronously hashes 3 Argon2id passwords, verifies 1 login, and builds a map preview without a configured `testTimeout`.
2. `be/package.json` declares `"node": ">=22.0.0"` and `be/src/auth/password.ts` falls back to `$scrypt$` on Node 22 runtimes lacking native `crypto.argon2Sync`, but `be/tests/auth.test.ts` strictly asserts `passwordHash.startsWith('$argon2id$')` — causing local test failures on Node 22 (CI passes only because it pins Node 24).

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `operator` / developers running `npm test` locally on Windows or Node 22.
- **Why does it matter:** Flaky or environment-dependent test failures erode trust in the test suite and slow down local verification before pushing PRs.
- **Evidence / Examples:**
  - Local `npm --prefix be test` run (2026-12-25, Node `v26.14.0`): `5 / 6 passed`; `maps.test.ts` line 91 failed with `Error: Test timed out in 5000ms` (`8757 ms`).
  - `be/src/auth/password.ts` vs. `be/tests/auth.test.ts` line 50 (`expect(stored!.passwordHash.startsWith('$argon2id$')).toBe(true)`).

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
