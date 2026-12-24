---
id: SIG-006
title: Protect STL exports and move map generation logic into a backend service
type: idea
status: explored
promoted_to: EPIC-006
reported_by: "@zhy1co"
date: 2026-12-24
area: architecture-security
domain: map-studio
actor: operator
---

# SIG-006: Protect STL exports and move map generation logic into a backend service

## What did we observe? (Problem or Idea)
Currently, all geographic data fetching (`elevation.ts`, `overpass.ts`), watertight mesh generation (`meshBuilder.ts`), and fabrication exporters (`.STL`, `16-bit .PNG`, `.SVG`, `.JSON`) run inside the public browser bundle (`fe`). Anyone can open DevTools to see which upstream APIs are called (AWS Terrarium, Overpass, OSM), read the algorithms, download print-ready STLs directly, or scrape Three.js WebGL buffers and print the models themselves.

**Proposed direction:**
1. Move upstream geo fetching, caching, rate limiting, mesh generation, and fabrication export logic into a backend service (`be` and/or private `job-prep-service`).
2. Remove `.STL`, `16-bit .PNG`, `.SVG`, and workshop `.JSON` export code and UI controls from the public storefront (`fe`).
3. Protect the buyer-facing 3D preview using **Tier 1 (interactive low-res preview)**: serve a heavily decimated, non-manifold/open-shell preview mesh (no bottom cap or side walls, normalized unit scale instead of mm) so Three.js orbiting stays smooth while WebGL dumps are unprintable.
4. Restrict interactive map customization & 3D model try-outs to registered/authenticated accounts (`CUSTOMER`/`OPERATOR`/`ADMIN`), and restrict full-resolution watertight STL / 16-bit PNG / SVG generation strictly to confirmed orders and authenticated Workshop Admins/Operators (`/admin/orders`).

## Who is affected?
- **Workshop owner / founder** (protects proprietary craft pipeline and prevents unpaid self-printing of generated maps)
- **Buyers** (still get a fast, smooth preview & order flow without needing technical export tools; registered users unlock interactive customization)
- **Admin / Operator** (still generates/downloads full-resolution production files for confirmed orders)

## Why does it matter?
Moving fabrication logic off the client is the only reliable way to prevent free STL extraction, hide upstream API dependencies/secrets, and protect the business model once the storefront is public.

## Evidence / Examples
- In `fe`, `src/services/elevation.ts`, `src/services/overpass.ts`, `src/engine/meshBuilder.ts`, `src/engine/stlExporter.ts`, `src/engine/heightmapExporter.ts`, and `src/engine/svgExporter.ts` currently execute entirely client-side.
- Aligns directly with the multi-repo architecture documented in `ADR-003`, `EPIC-003` (Admin Auth & Order Management), and `EPIC-004` (Remote Job Prep & Fabrication Pipeline).

## Next Step
- [x] Promoted to `EPIC-006` / `STORY-010` / `STORY-011` (`ADR-003`, `GOV-005`) — Tier 1 open-shell preview mesh, separate Node.js/TypeScript `be` repo, and registered-user customization gate.
