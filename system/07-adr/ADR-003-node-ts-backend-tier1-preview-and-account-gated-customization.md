# ADR-003: Node.js/TypeScript Backend, Tier 1 Preview Protection & Registered-User Customization Gate

- **Status:** Accepted
- **Date:** 2026-12-24
- **Owners:** `@zhy1co`

## Context
The current `fe` v1 storefront executes all geographic data fetching (`elevation.ts`, `overpass.ts`), watertight mesh generation (`meshBuilder.ts`), and fabrication exporters (`.STL`, `16-bit .PNG`, `.SVG`, `.JSON`) directly in the public browser bundle. As documented in `SIG-006`, anyone can inspect DevTools to discover upstream data sources, copy proprietary algorithms, download print-ready STL files without ordering, or scrape Three.js WebGL buffers.

At the same time, upcoming storefront features — interactive map customization, future **Meshy.ai** image-to-3D figurine try-outs (`SIG-010`), and abuse/quota protection — require a backend service (`be`) with authenticated user accounts and server-side I/O orchestration without adding unnecessary operational weight on day one.

## Decision

1. **Separate `be` Repository in Node.js 22 + TypeScript + Fastify + PostgreSQL (Prisma):**
   - Stand up an independent `zhmy-workshop/be` repository using Node.js 22, TypeScript, Fastify, and PostgreSQL (via Prisma ORM).
   - Reuse the existing TypeScript map/geometry engine (`elevation`, `overpass` including multipolygon water holes, `meshBuilder`, `stlExporter`, `heightmapExporter`, `svgExporter`, `specExporter`) on the server with zero rewrite.
   - Orchestrate future **Meshy.ai** REST API calls and webhooks directly from `be` as lightweight async I/O.
   - **Delay Python** until `job-prep-service` (`ADR-002`) genuinely requires native `trimesh`, boolean repair, slicer, or CAM CLI processing.

2. **Tier 1 Preview Protection & Removal of Public Exporters:**
   - `be` computes full-resolution geometry server-side and exposes `POST /api/v1/maps/preview` returning a **Tier 1** decimated, non-manifold / open-shell preview mesh (no watertight bottom cap or side skirts, normalized unit coordinates instead of physical `mm`, vertex colors + water cutout mask) suitable for smooth interactive Three.js orbiting while unprintable if scraped.
   - Remove `.STL`, `16-bit .PNG`, `.SVG`, and workshop cut-list `.JSON` exporter code and UI buttons completely from the public `fe` bundle.
   - Restrict full-resolution watertight `.STL`, `16-bit .PNG`, `.SVG`, and `.JSON` generation (`POST /api/v1/admin/maps/export`) strictly to `ADMIN` / `OPERATOR` roles and confirmed orders.

3. **Registered-User Customization Gate & Unified RBAC:**
   - Storefront **guests** may browse the catalog and view static/curated gallery showcases without an account.
   - **Only registered, authenticated users** can interactively customize maps or play with 3D model try-outs (including future quota-limited Meshy.ai figurine previews).
   - Implement unified user accounts and sessions in `be` using Argon2id password hashing, `HttpOnly` / `SameSite=Lax` cookies, rate limiting, and RBAC roles `CUSTOMER`, `OPERATOR`, and `ADMIN` (keeping scoped `ServiceToken` credentials separate for future remote `job-prep-service` workers).

## Consequences

### Positive
- Zero rewrite of ~1,500 lines of already-verified TypeScript map/DEM/OSM/multipolygon logic.
- Single language (`TypeScript`) and shared DTO contracts across `fe` and `be`, with small Docker image footprint and fast async I/O for upstream geo APIs and Meshy.ai webhooks.
- Unpaid STL extraction and anonymous bot scraping/credit burn are blocked while buyers still enjoy smooth interactive 3D orbiting inside the wooden frame.
- Unified auth (`CUSTOMER` / `OPERATOR` / `ADMIN`) supports both registered-shopper gating (`SIG-006`, `SIG-009`, `SIG-010`) and the upcoming Admin Portal (`SIG-008`, `EPIC-003`).

### Negative / Trade-offs
- Requires running and deploying `be` + PostgreSQL alongside `fe` for interactive customization.
- Node.js lacks Python's native `trimesh`/CAD boolean ecosystem; heavy printability auto-repair and slicing remain deferred to a dedicated Python `job-prep-service` worker when needed.
- Tier 1 open-shell meshes deter casual theft and unprintable dumps, though a determined user could still attempt manual mesh closing/repair (acceptable trade-off vs. static images).

## Alternatives Considered
- **Python (FastAPI) for `be` now:** Rejected for Iteration 1 because it forces porting the working TS map engine immediately, duplicates DTOs, and adds larger Docker images / multi-worker RAM overhead when Meshy.ai already handles AI 3D generation over HTTP.
- **Tier 2 (server-rendered turntable images only):** Rejected because interactive WebGL orbiting in the solid wood frame is a core selling experience and server-side headless rendering adds GPU/Chromium ops cost.
- **Anonymous guest map customization:** Rejected because it increases scraping/rate-limit abuse and cannot enforce per-account quotas for costly future Meshy.ai generations.
