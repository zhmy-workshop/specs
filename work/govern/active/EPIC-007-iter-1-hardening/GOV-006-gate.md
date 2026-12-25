---
id: GOV-006
title: Security, Reliability & Performance Hardening (Track 1)
status: task-plan
epic: EPIC-007
stories:
  - STORY-012
  - STORY-013
task_ids:
  - TASK-026
  - TASK-027
signals:
  - SIG-028
  - SIG-030
  - SIG-031
  - SIG-032
  - SIG-033
  - SIG-034
  - SIG-035
  - SIG-036
  - SIG-037
repos_touched:
  - be
  - fe
implementer: "@zhy1co"
date: 2026-12-25
---

# GOV-006: Security, Reliability & Performance Hardening (Track 1)

## Summary of Changes
Iteration 1 governance gate for **`EPIC-007`**, promoting Track 1 signals (`SIG-028`, `SIG-030`–`SIG-037`) into single-repo tasks:
- **`TASK-026` (`be`):** Bbox cap & tile-explosion fix, async Argon2id + timing-leak fix + session cleanup + global rate limit + `trustProxy`, `@fastify/helmet`, `@fastify/compress` + quantized caching, Nominatim search proxy, dependency audit remediation, and test timeout/Node 22 portability fixes.
- **`TASK-027` (`fe`):** `previewDecoder.ts` corrupted payload/non-finite float guard, backend place search proxy integration, and on-demand `Preview3D` rendering.

## Verification Checklist (Definition of Done)
- [ ] `TASK-026` (`be`) `typecheck`, `test`, `build`, and `npm audit --omit=dev` verified
- [ ] `TASK-027` (`fe`) `build` and bundle hygiene scan (`0` direct Nominatim/Overpass/DEM/exporter URLs) verified
- [ ] PRs opened into `dev` for both `be` and `fe`
- [ ] Living docs updated & `ontology:build` passes before archiving
