---
id: SIG-036
title: Fix auth.ts Argon2id timing enumeration, sync event-loop stall, and session cleanup
type: problem
status: explored
domain: admin-auth
actor: admin
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-036: Fix auth.ts Argon2id timing enumeration, sync event-loop stall, and session cleanup

## 1. Captured Observation (Problem or Idea)
Three live security/performance issues were reproduced in `zhmy-workshop/be` (`f8b2de5`) authentication:
1. **Timing side-channel email enumeration (`be/src/routes/auth.ts`):** When an email does not exist, `verifyPassword()` is skipped and `401` returns immediately; when it does exist, Argon2id runs first — exposing registered emails via response timing.
2. **Main event-loop freeze (`be/src/auth/password.ts`):** `crypto.argon2Sync` blocks Node's single main thread (~267 ms per call), stalling unrelated requests (even `GET /health`) under concurrent logins/registrations.
3. **Session leak & unthrottled auth endpoints (`be/src/auth/memoryRepository.ts`, `be/src/app.ts`):** `deleteExpiredSessions()` is never called anywhere, `/api/v1/auth/me`, `/logout`, and `/health` lack global rate limits, and `trustProxy` is not configured for reverse-proxy deployments.

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `admin` and `buyer` (account privacy, API availability under login bursts, memory stability).
- **Why does it matter:** Attackers can enumerate valid buyer/staff emails despite identical `401` messages, and just a handful of concurrent login requests can freeze the entire backend API.
- **Evidence / Examples:**
  - Live audit test `TC-BREAK-002` (`qa/tests/audit/break-security-perf-cost.test.ts`): existing email median **`267.2 ms`** vs. missing email **`0.8 ms`** (**`341.6×` ratio**).
  - Live audit test `TC-BREAK-003`: `GET /health` stalled **`821.6 ms`** during just **3 concurrent logins**.
  - Recommended direction: verify a dummy Argon2id hash when user is null, move password hashing/verification off the event loop (async Argon2 / worker thread), schedule expired-session cleanup, add global rate limits, and configure `trustProxy` safely.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
