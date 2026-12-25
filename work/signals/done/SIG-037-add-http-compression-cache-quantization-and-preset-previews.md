---
id: SIG-037
title: Add HTTP gzip/brotli compression, quantized cache keys, and pre-baked preset previews
type: idea
status: explored
domain: map-studio
actor: operator
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-037: Add HTTP gzip/brotli compression, quantized cache keys, and pre-baked preset previews

## 1. Captured Observation (Problem or Idea)
Optimize backend compute, upstream geo traffic, and outbound bandwidth for Tier 1 map previews:
1. **Enable HTTP compression (`@fastify/compress`):** Tier 1 preview responses (base64 Float32 arrays) are currently sent uncompressed over the wire.
2. **Quantize DEM/OSM cache keys:** `be/src/map-engine/elevation.ts` (`gridCache`) uses `bounds.toFixed(4)` (~11 m precision), causing cache misses whenever a user pans slightly.
3. **Pre-bake / cache curated presets:** Every newly signed-in user currently triggers a fresh live server build for the default `Planina Tara` preset.

## 2. Enriched Context
- **Who is affected (`actor`):** Workshop `operator` (lower hosting egress bills, fewer redundant Overpass/S3 calls) and `buyer` (faster preview loads, especially on mobile networks).
- **Why does it matter:** Compression typically shrinks base64 geometry JSON by ~60–75%, while quantized caching and pre-warmed presets turn repeated cold builds into fast, near-zero-cost cache hits.
- **Evidence / Examples:**
  - Live audit test `TC-COST-002` (`qa/tests/audit/break-security-perf-cost.test.ts`): single Tier 1 preview response sent **`1,222,495` bytes** uncompressed (`content-encoding: none`) even when client requested `Accept-Encoding: gzip, br`.
  - `TC-COST-001` already confirmed visual-only edits in `fe` trigger `0` extra preview requests — compression + caching address the remaining compute/egress cost.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
