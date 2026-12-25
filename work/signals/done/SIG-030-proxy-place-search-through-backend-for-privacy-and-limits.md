---
id: SIG-030
title: Proxy place search through backend for user privacy and Nominatim rate limits
type: problem
status: explored
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: EPIC-007
---

# SIG-030: Proxy place search through backend for user privacy and Nominatim rate limits

## 1. Captured Observation (Problem or Idea)
Even after `EPIC-006` moved 3D map generation and Overpass/DEM fetching into `be`, `fe/src/services/geocoder.ts` still calls `nominatim.openstreetmap.org/search` directly from the browser (and `fe/src/components/MapSelector.tsx` loads `tile.openstreetmap.org` tiles directly). This sends user IP addresses and searched home addresses directly to OpenStreetMap and risks hitting Nominatim's strict public rate limits as traffic grows.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (privacy when searching personal/home addresses, especially with `SIG-016` address highlighting) and workshop `operator` (reliable search without public Nominatim throttling/blocks).
- **Why does it matter:** Proxying place search through `be` (with caching, rate limiting, and a compliant identifying `User-Agent`) protects user privacy, aligns with `EPIC-006`/`ADR-003` backend-gateway principles, and should be paired with disclosing 2D map tiles/search in the Privacy Policy before public launch.
- **Evidence / Examples:**
  - `fe/src/services/geocoder.ts` (`searchPlace`) calls `https://nominatim.openstreetmap.org/search` directly from the browser (`fe` `3d6f978`).
  - `be/src/map-engine/geocoder.ts` already exists on the backend (`be` `f8b2de5`) and can back a cached search endpoint.
  - Covered by `TC-PRIV-005` and `TC-COPY-003` in local QA suite `test-cases/07-privacy-and-copyright-tests.md`.

## 3. Next Step
- [x] Promoted to `EPIC-007` (`STORY-012` / `STORY-013`, `GOV-006`)
