# System Architecture — žmi_radionica (`zhmy_workshop`)

> **Status:** Living Source of Truth (v1 Frontend Live; Backend & Remote Services Planned)
> **Last Updated:** 2026-12-16

---

## 1. Repository & Component Map

Each deployable unit lives in its own Git repository and is composed into one system via contracts in `specs` and deployment manifests in `deploy` *(Planned)*.

| Repository | Status | Runtime / Tech Stack | Responsibility |
|---|---|---|---|
| `specs` | **Live** | Markdown, YAML, Mermaid, Node.js (Ontology Manager CLI, UI & MCP Server) | Living Source of Truth, Spec Ontology Control Plane (`ontology:build` / `ontology:ui` / `zhmy-ontology` MCP), and Change Governance. |
| `fe` | **Live (v1)** | React 19, TypeScript 5.7, Vite 6, Three.js 0.172, Leaflet 1.9, Lucide Icons | Public Web Shop, Interactive 3D/CNC Framed Map Studio, and *(Planned)* Admin Portal UI. |
| `be` | **Planned** | `TBD` (e.g., Node/TypeScript or Go/Python) + Relational DB (`TBD`, e.g., PostgreSQL) | REST/HTTP API for Web Shop catalog, Admin Auth, Order Management, and Job Dispatch. |
| `job-prep-service` | **Planned** | `TBD` (dedicated worker runtime; may run Python/C++/Node + slicer/CAM CLI tools) | Runs on a separate/workshop machine; consumes fabrication jobs from queue, generates/slices STL/PNG/SVG/G-code, uploads outputs to shared storage. |
| `printer-service` / `cnc-service` | **Future** | `TBD` (workshop local host) | Optional machine-control adapters (e.g., Bambu/OctoPrint/Klipper/GRBL/Mach3) reporting real-time print/carve telemetry. |
| `deploy` | **Planned** | Docker Compose / IaC / CI configs | Packs `fe`, `be`, DB, Queue, Storage, and reverse proxy into 1 runnable system. |

---

## 2. Current v1 Frontend Architecture (`fe`)

Currently deployed as a self-contained static SPA built with Vite (`npm run build` → `dist/`):

- **UI Layer (`src/components/`):** `Header`, `HeroBanner`, `MapSelector` (Leaflet + aspect-locked viewfinder), `Preview3D` (Three.js orbit preview + live wooden frame + canvas plaque texture), `ConfigPanel`, `ExportPanel`, `WorkshopShowcase`, `OrderDrawer`.
- **External Data Integrations (`src/services/`):**
  - `geocoder.ts` — OpenStreetMap Nominatim search & bounding-box geodesic sizing.
  - `elevation.ts` — AWS Terrarium DEM tile fetching, bilinear resampling, smoothing, and deterministic procedural fallback.
  - `overpass.ts` — OpenStreetMap Overpass API fetching (3 mirrors, `out tags geom;`, `0.025 × 0.035°` clamp) with automatic secondary fallback to OSM API 0.6 `/map` (`0.012 × 0.016°` clamp, 25 s timeout) and deterministic procedural fallback when all live endpoints fail.
- **Fabrication Engine (`src/engine/`):**
  - `meshBuilder.ts` — Native Z-up physical millimeter geometry (`Z = 0` build plate bottom), watertight perimeter-fan bottom cap.
  - `stlExporter.ts` — Binary `.STL` generator (`84 + N*50` bytes).
  - `heightmapExporter.ts` — Pure TypeScript 16-bit Grayscale `.PNG` encoder (no 8-bit stair-stepping).
  - `svgExporter.ts` — True-millimeter layered `.SVG` (marching-squares terrain contours / separated city layers).
  - `specExporter.ts` — Workshop Job Sheet `.JSON` (wood cut list, rabbet clearance, fabrication settings, pricing).
- **Catalog & i18n (`src/data/catalog.ts`, `src/i18n/translations.ts`):**
  - Bilingual `SR` (Latinica) / `EN`, dual currency `RSD` / `EUR` (approx. `117.2 RSD/EUR`).

---

## 3. Planned Multi-Service Architecture (`be` + Remote `job-prep-service`)

### 3.1 Communication Patterns
- **`fe` ↔ `be`:** Synchronous HTTPS JSON REST API (contracts documented in `domains/*/contracts.md`).
- **`be` ↔ `job-prep-service`:** Asynchronous **Job Queue** (`TBD`: Redis/BullMQ, RabbitMQ, or DB-backed job polling API) so the remote machine can work offline-resiliently and never blocks web requests.
- **File Exchange (`be` ↔ `job-prep-service`):** **Shared Object Storage** (`TBD`: S3-compatible / MinIO) holding immutable job inputs (`job-spec.json`, customer uploads) and processed fabrication outputs (`.stl`, `.png`, `.svg`, `.gcode`).

### 3.2 Core Data Stores *(Planned)*
| Store | Purpose | Technology |
|---|---|---|
| **Primary Database** | Products, Users/Admins, Orders, Order State History, Fabrication Job Metadata | `TBD` (Recommended: PostgreSQL) |
| **Job Queue** | Pending/in-progress fabrication prep jobs with retries & dead-letter queue | `TBD` (Recommended: Redis or RabbitMQ) |
| **Object Storage** | Heavy binary files (`.stl`, 16-bit `.png`, `.svg`, `.gcode`, product images) | `TBD` (Recommended: S3 / MinIO) |

---

## 4. Diagrams
See [`03-diagrams/`](./03-diagrams/):
- [`system-context.mmd`](./03-diagrams/system-context.mmd)
- [`order-to-fabrication-flow.mmd`](./03-diagrams/order-to-fabrication-flow.mmd)
- [`deployment-topology.mmd`](./03-diagrams/deployment-topology.mmd)

---

## 5. Architecture Decision Records
- [`ADR-001`](./07-adr/ADR-001-separate-repos-and-living-specs.md) — Separate Repositories with Living Spec Repo as Source of Truth
- [`ADR-002`](./07-adr/ADR-002-dedicated-remote-job-prep-service.md) — Dedicated Remote Job Preparation Service for Printer & CNC Processing
