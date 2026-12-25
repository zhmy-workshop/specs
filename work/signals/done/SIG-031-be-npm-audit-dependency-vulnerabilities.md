---
id: SIG-031
title: Remediate npm audit dependency vulnerabilities in backend (be)
type: problem
status: explored
domain: admin-auth
actor: admin
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-031: Remediate npm audit dependency vulnerabilities in backend (be)

## 1. Captured Observation (Problem or Idea)
`npm audit` on `zhmy-workshop/be` (`f8b2de5`) reports **8 vulnerabilities** (**5 high** in production dependencies and **2 critical + 1 moderate** in dev dependencies). By comparison, `fe` production dependencies have **0 vulnerabilities**.

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `admin` (production API exposure, DoS/ReDoS risk, and CI supply-chain hygiene).
- **Why does it matter:** `zod` validates every public auth and map preview request body on `be`; upgrading vulnerable production and dev dependencies before public deployment reduces memory-exhaustion, ReDoS, and tooling risks.
- **Evidence / Examples:**
  - `npm --prefix be audit --omit=dev` (2026-12-25): **5 high**:
    - `zod < 4.6.6` — memory exhaustion on oversized constrained collections (`GHSA-mrhx-c7xc-m3w5`; requires breaking upgrade to `zod@4.6.7`).
    - `deepmerge-ts < 8.0.0` — stack exhaustion (`GHSA-ggr8-5vv4-36mx`, via `@prisma/config` / `prisma`).
    - `effect <= 3.22.0` — ReDoS (`GHSA-7589-6fvf-x4pw`, via `@prisma/config` / `prisma`).
  - `npm --prefix be audit` (dev-only): **2 critical** (`tinypool <= 2.1.1` prototype pollution via `vitest@3`) and **1 moderate** (`@vitest/mocker` path traversal).

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
