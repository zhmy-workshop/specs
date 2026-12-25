---
id: TASK-026
type: task
title: Harden be security, reliability, caching, search proxy, dependencies & tests
status: planned
story: STORY-012
epic: EPIC-007
domain: map-studio
repo: be
components:
  - package.json
  - vitest.config.ts
  - src/app.ts
  - src/config.ts
  - src/auth/password.ts
  - src/routes/auth.ts
  - src/routes/maps.ts
  - src/map-engine/elevation.ts
  - src/map-engine/overpass.ts
  - tests/
branch: feature/TASK-026-be-security-reliability-perf
assignee: "@zhy1co"
date: 2026-12-25
---

# TASK-026: Harden be security, reliability, caching, search proxy, dependencies & tests

## Acceptance Criteria (ACs)
- [ ] `AC-1` (`SIG-035`): Reject oversized map bboxes (`> 3°` or `> 250 km` span) with `400`, and cap `elevation.ts` zoom/tile count (`<= 16` tiles, never falling back to `z = 8` for wide bboxes).
- [ ] `AC-2` (`SIG-036`): Async Argon2id hashing/verification (off main thread via `crypto.argon2`), dummy-hash verification when user is null (constant-time email check), periodic `deleteExpiredSessions()`, global rate limit + `trustProxy` config.
- [ ] `AC-3` (`SIG-032`): Register `@fastify/helmet` emitting standard HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, etc.).
- [ ] `AC-4` (`SIG-037`): Register `@fastify/compress` (gzip/brotli), quantize DEM/OSM cache keys, and cache Tier 1 preview responses for repeated/preset requests.
- [ ] `AC-5` (`SIG-030`): Add rate-limited, cached `GET /api/v1/maps/search?q=...` proxying Nominatim with compliant `User-Agent`.
- [ ] `AC-6` (`SIG-031`): Upgrade vulnerable dependencies (`zod`, `vitest`, etc.) so `npm audit --omit=dev` has 0 high/critical vulnerabilities (or document any upstream-blocked transitive advisories).
- [ ] `AC-7` (`SIG-033`): Configure Vitest `testTimeout` (`15000 ms`) and make `auth.test.ts` hash assertion portable on Node 22 (`$scrypt$`) and Node 24+ (`$argon2id$`), with all unit/security tests passing.

## Verification Steps
- [ ] All ACs above verified with automated tests
- [ ] `typecheck`, `test`, and `build` pass cleanly
- [ ] PR opened into `dev` and linked in `GOV-006-gate.md`
