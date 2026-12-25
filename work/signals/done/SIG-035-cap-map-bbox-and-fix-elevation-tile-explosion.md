---
id: SIG-035
title: Cap max map bbox and fix elevation.ts z=8 tile-explosion DoS
type: problem
status: explored
domain: map-studio
actor: operator
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-035: Cap max map bbox and fix elevation.ts z=8 tile-explosion DoS

## 1. Captured Observation (Problem or Idea)
A single wide bounding-box request to `POST /api/v1/maps/preview` (or admin export) can trigger an unbounded burst of S3 elevation tile downloads:
- `be/src/routes/maps.ts` (`mapRequestSchema`) accepts whole-world bounds (`north: 85, south: -85, east: 180, west: -180`) with no maximum area/span limit.
- `be/src/map-engine/elevation.ts` (`chooseOptimalZoom`) loops `z = 14..5` looking for `<= 9` tiles, and when even `z = 5` exceeds 9 tiles it falls back to `return 8` — spawning hundreds to **65,536 concurrent S3 tile fetches** in `Promise.all()`.

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `operator` (API availability, memory/OOM crashes, egress cost spikes) and `buyer` (service outage).
- **Why does it matter:** One malformed or malicious authenticated request can exhaust backend RAM, sockets, and upstream S3 connections. Adding a max bbox span check (`400`) and capping fallback zoom / tile count prevents trivial denial-of-service.
- **Evidence / Examples:**
  - Live audit test `TC-BREAK-001` (`qa/tests/audit/break-security-perf-cost.test.ts`, mocked `fetch`): bbox `55..25°N, 0..40°E` fell back to **`zoom=8`** and attempted **`870` concurrent S3 tile fetches**.
  - Live audit test `TC-BIZ-001`: whole-world bbox (`85..-85, 180..-180`) returned **`200`** (`1,323,288` bytes) instead of `400`.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
