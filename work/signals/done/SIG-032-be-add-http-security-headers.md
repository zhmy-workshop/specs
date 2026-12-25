---
id: SIG-032
title: Add HTTP security headers middleware (@fastify/helmet) to backend (be)
type: problem
status: explored
domain: admin-auth
actor: admin
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-032: Add HTTP security headers middleware (@fastify/helmet) to backend (be)

## 1. Captured Observation (Problem or Idea)
`be/src/app.ts` (`f8b2de5`) does not register HTTP security headers middleware (e.g., `@fastify/helmet`) to emit standard hardening headers such as `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options`, `Content-Security-Policy`, and `Referrer-Policy`.

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `admin` and `buyer` (baseline browser/transport hardening for authenticated sessions and admin endpoints).
- **Why does it matter:** Standard security headers defend against clickjacking, MIME-sniffing, and downgrade attacks with minimal overhead, aligning `be` with `NFR-004`.
- **Evidence / Examples:**
  - Verified in `be/src/app.ts` (`f8b2de5`): registers `@fastify/cors`, `@fastify/cookie`, and `@fastify/rate-limit`, with no `@fastify/helmet` or equivalent header hook.
  - Covered by `TC-SEC-019` in local QA suite `test-cases/06-security-tests.md`.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
