# High-Level Design (HLD) — žmi_radionica (`zhmy_workshop`)

> **Status:** Living Source of Truth (v1 Baseline + Planned Platform)
> **Last Updated:** 2026-12-16
> **Rebuild Rule:** Together with `02-architecture.md`, `03-diagrams/`, `04-requirements.md`, `05-test-plan.md`, `06-devops-plan.md`, and `domains/*`, this document must remain complete enough to rebuild the entire stack from scratch without reading archived Epics.

---

## 1. System Purpose
**žmi_radionica** (`zhmy_workshop`) is a Serbian craft & digital fabrication platform combining:
1. **Customer-Facing Web Shop & 3D Map Studio (`fe`)** — Buyers browse products (framed 3D/CNC maps, wooden & 3D printed toys, bespoke 3D prints, custom kids furniture), customize 3D topographic/city maps in solid wood frames, and submit orders.
2. **Backend API & Order Management (`be`)** — *(Planned)* Handles product catalog, checkout, admin authentication, order lifecycle management, and dispatches fabrication jobs.
3. **Remote Job Preparation Service (`job-prep-service`)** — *(Planned)* Runs on a dedicated/workshop machine to pick up paid fabrication orders asynchronously, generate/slice/prepare production files (`.STL`, 16-bit `.PNG` heightmap, layered `.SVG`, `.DXF`, G-code), and mark jobs ready for production.
4. **Machine Execution (`printer-service` / `cnc-service`)** — *(Future)* Interfaces with workshop 3D printers and CNC routers/lasers to track job status and completion.

---

## 2. Current vs. Planned Capabilities

| Capability | Domain Spec | Status | Primary App/Service |
|---|---|---|---|
| Framed 3D & CNC Map Studio | [`domains/map-studio`](../domains/map-studio/design.md) | **Live (v1)** | `fe` (client-side) |
| Web Shop (Catalog, Cart, Checkout) | [`domains/web-shop`](../domains/web-shop/design.md) | **Planned** (v1 showcase live in `fe`) | `fe` + `be` |
| Admin Login & RBAC | [`domains/admin-auth`](../domains/admin-auth/design.md) | **Planned** | `fe` (Admin UI) + `be` |
| Order Management | [`domains/order-management`](../domains/order-management/design.md) | **Planned** (local drawer in `fe`) | `fe` (Admin UI) + `be` |
| Remote Job Prep & Fabrication Pipeline | [`domains/job-prep-and-fabrication`](../domains/job-prep-and-fabrication/design.md) | **Planned** | `job-prep-service` + `be` |

---

## 3. High-Level End-to-End Flow

1. **Discover & Configure (`fe`)**
   - Buyer opens the bilingual (`SR` / `EN`) storefront with dual currency (`RSD` / `EUR`).
   - For Framed 3D Maps, buyer searches/frames a geographic area, selects frame size, solid wood finish, relief material (3D PLA or CNC Beech), and plaque text, and inspects a real-time 3D wooden-framed preview.
2. **Order Placement (`fe` → `be`)** *(Planned — currently local Order Summary Drawer in `fe`)*
   - Buyer submits cart/custom map configuration + shipping & payment choice.
   - `be` validates pricing, persists the order (`PENDING_PAYMENT` / `CONFIRMED`), and notifies the workshop.
3. **Admin Review & Queueing (`fe` Admin → `be`)** *(Planned)*
   - Authenticated workshop admin reviews incoming orders, updates statuses, and triggers or approves fabrication preparation.
4. **Asynchronous Job Preparation (`be` → Queue → `job-prep-service`)** *(Planned)*
   - `be` publishes a fabrication job message referencing the order's job spec (`JSON`) and input assets in shared object storage.
   - `job-prep-service` (running on a separate workshop/compute machine) pulls the job, runs heavy geometry/slicing/CAM processing, uploads production-ready files back to shared storage, and updates job status to `READY_FOR_FABRICATION`.
5. **Workshop Fabrication & Fulfillment (3D Printer / CNC / Woodworking)**
   - Operator (or future `printer-service` / `cnc-service`) runs the print/CNC carve, assembles the solid wood frame using the cut list, marks the order `PACKED` → `SHIPPED` → `DELIVERED`.

---

## 4. Actors & Roles

| Actor | Interface | Responsibilities |
|---|---|---|
| **Buyer (Customer)** | Public Web Shop (`fe`) | Browse catalog, configure custom maps/products, place orders, track order status. |
| **Workshop Admin** | Admin Portal (`fe` protected routes) | Log in securely, manage products/pricing, review & progress orders, retry/inspect fabrication jobs. |
| **3D Print / CNC Operator** | Admin Portal / Workshop Machine | Download or trigger print/CNC files, verify physical fitment, update fabrication status. |
| **Remote Worker (`job-prep-service`)** | Job Queue + Storage + Callback API | Headless automated processing of heavy CAD/STL/slicing/G-code tasks on a separate machine. |

---

## 5. Boundaries & Ownership

- **Repository Model:** Separate Git repositories per deployable unit (`specs`, `fe`, and future `be`, `job-prep-service`, `printer-service`, `cnc-service`, `deploy`). See [`ADR-001`](./07-adr/ADR-001-separate-repos-and-living-specs.md).
- **Source of Truth:** `specs/system/` and `specs/domains/` always describe the **current state** (with planned sections explicitly tagged `Planned` or `TBD`).
- **Epics (`02-explore/`):** Represent **future deltas only**. Delivered Epics are moved to `02-explore/archive/` as historical context.
