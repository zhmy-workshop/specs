---
id: SIG-038
title: Add FinOps spend guardrails for paid external generation APIs (Meshy.ai / SIG-010)
type: idea
status: enriched
domain: web-shop
actor: admin
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-038: Add FinOps spend guardrails for paid external generation APIs (Meshy.ai / SIG-010)

## 1. Captured Observation (Problem or Idea)
Before connecting paid external generation providers (such as **Meshy.ai** image-to-3D figurines in `SIG-010` or future paid geocoding/tile APIs), put hard cost-control guardrails in `be`:
1. **Hard global daily/monthly spend circuit-breaker** (pauses paid calls with graceful `503` + admin alert when cap is hit).
2. **Per-verified-account free try-out quota** paired with email verification (`SIG-011`) and CAPTCHA / IP throttling on signup to prevent throwaway-account farming (Sybil abuse).
3. **SHA-256 content-hash deduplication** (`image bytes + style`) so re-uploading the same photo reuses the cached result (`$0`).
4. **Pre-spend input validation** (file type, dimensions, `<= 10 MB`) and run expensive high-res refine/re-topology **only after payment confirmation**.

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `admin` (protects wallet/API budget from bugs, retry loops, or bot farms) and legitimate `buyer`s (keeps try-out service reliably funded).
- **Why does it matter:** Without hard server-side spend caps and account verification, a single bot script creating free accounts or re-submitting identical jobs could burn through paid Meshy.ai credits in minutes.
- **Evidence / Examples:**
  - Directly supports `SIG-010` (Meshy.ai figurine pipeline) and `ADR-003` (server-side API orchestration).
  - Documented as `TC-COST-005`, `TC-COST-006`, and `TC-BIZ-002` in local QA suite `test-cases/08-business-finops-ux-break-tests.md`.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
