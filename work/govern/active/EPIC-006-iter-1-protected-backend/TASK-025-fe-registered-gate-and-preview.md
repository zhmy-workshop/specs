---
id: TASK-025
type: task
title: Gate interactive map customization to registered users, wire Tier 1 preview & remove public exporters
status: planned
story: STORY-011
epic: EPIC-006
domain: map-studio
repo: fe
components:
  - src/App.tsx
  - src/components/Preview3D.tsx
  - src/components/ConfigPanel.tsx
  - src/services/
  - src/i18n/translations.ts
branch: feature/TASK-025-fe-registered-gate-and-tier1-preview
assignee: "@zhy1co"
date: 2026-12-24
---

# TASK-025: Gate interactive map customization to registered users, wire Tier 1 preview & remove public exporters

## Implementation Plan
1. Add guest showcase view displaying static/curated framed map previews alongside a clear bilingual (`SR`/`EN`) prompt to register or sign in for interactive map customization.
2. Build register, login, and logout UI flows wired to `be` `/api/v1/auth/*` (using `credentials: 'include'`) and unlock interactive customization immediately upon sign-in.
3. Replace client-side `elevation.ts`, `overpass.ts`, and `meshBuilder.ts` execution with a lightweight client calling `be` `POST /api/v1/maps/preview` and rendering the returned Tier 1 open-shell mesh inside the solid wood frame (preserving natural/material toggle and glossy water backing preview).
4. Delete `stlExporter.ts`, `heightmapExporter.ts`, `svgExporter.ts`, workshop cut-list `.JSON` download code, and all corresponding UI export buttons from `fe`.
5. Verify `npm run build` (`tsc --noEmit && vite build`) succeeds and bundle output contains zero fabrication exporter code or direct DEM/Overpass URLs.

## Acceptance Criteria (ACs)
- [ ] `AC-1`: Unauthenticated visitors see the storefront and static/curated gallery previews; interactive map customization controls prompt sign-in / registration (bilingual `SR`/`EN`).
- [ ] `AC-2`: Register/Login/Logout UI flows authenticate against `be` `/api/v1/auth/*` and unlock interactive map customization immediately upon sign-in.
- [ ] `AC-3`: Authenticated 3D preview requests geometry from `be` `POST /api/v1/maps/preview` and renders the Tier 1 open-shell mesh inside the solid wood frame; browser makes zero direct calls to Overpass, OSM API 0.6 `/map`, or AWS Terrarium DEM tiles.
- [ ] `AC-4`: All fabrication exporters (`stlExporter.ts`, `heightmapExporter.ts`, `svgExporter.ts`, workshop cut-list `.JSON` downloads) and their UI buttons are completely removed from the public `fe` bundle (`npm run build` output contains zero STL/heightmap/SVG export logic).
- [ ] `AC-5`: `npm run build` (`tsc --noEmit && vite build`) passes cleanly and bilingual `SR`/`EN` UI works on desktop and mobile.

## Verification Steps
- [ ] All ACs above verified
- [ ] Automated build / typecheck passes
- [ ] PR opened into `dev` and linked in `GOV-005-gate.md`
