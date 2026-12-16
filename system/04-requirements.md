# Master Requirements List — žmi_radionica (`zhmy_workshop`)

> **Status:** Living Source of Truth
> **Last Updated:** 2026-12-16
> **Convention:** Detailed functional requirements live in each domain (`domains/<domain>/requirements.md`). This file holds system-wide Non-Functional Requirements (NFRs) and links all domain requirement catalogs.

---

## 1. Domain Requirement Catalogs

| Domain | Requirements File | Status |
|---|---|---|
| Framed 3D & CNC Map Studio | [`domains/map-studio/requirements.md`](../domains/map-studio/requirements.md) | **Live (v1)** |
| Web Shop (Catalog, Cart, Checkout) | [`domains/web-shop/requirements.md`](../domains/web-shop/requirements.md) | **Planned** |
| Admin Login & RBAC | [`domains/admin-auth/requirements.md`](../domains/admin-auth/requirements.md) | **Planned** |
| Order Management | [`domains/order-management/requirements.md`](../domains/order-management/requirements.md) | **Planned** |
| Remote Job Prep & Fabrication (Printer/CNC) | [`domains/job-prep-and-fabrication/requirements.md`](../domains/job-prep-and-fabrication/requirements.md) | **Planned** |

---

## 2. System-Wide Non-Functional Requirements (NFRs)

| ID | Category | Requirement | Status |
|---|---|---|---|
| `NFR-001` | **Localization** | Customer-facing UI must support bilingual Serbian Latin (`SR`) and English (`EN`) with dual currency display (`RSD` and `EUR`). | **Live (`fe`)** |
| `NFR-002` | **Physical Accuracy** | All exported fabrication files (`.STL`, `.PNG` heightmap, `.SVG`, `.JSON` cut list) must preserve exact physical millimeter dimensions and `+0.5 mm` wood frame rabbet clearance. | **Live (`fe`)** |
| `NFR-003` | **Offline / API Resilience** | External map data pipelines (DEM elevation, OSM Overpass) must gracefully degrade to deterministic procedural fallback with visible UI status when offline or rate-limited. | **Live (`fe`)** |
| `NFR-004` | **Security (Admin)** | Admin endpoints and UI routes must require strong authentication, hashed passwords (Argon2/bcrypt), HTTPS-only transport, and role-based authorization. | **Planned (`be`/`fe`)** |
| `NFR-005` | **Workload Isolation** | Heavy 3D slicing, CAM, and file processing must run asynchronously off the main `be` request path (on a separate machine via `job-prep-service`) so storefront latency is unaffected. | **Planned** |
| `NFR-006` | **Remote Worker Reliability** | `job-prep-service` must connect outbound-only to the queue/API (no public inbound port required on the workshop machine), support idempotent retries, and tolerate workshop PC reboots/disconnects without losing orders. | **Planned** |
| `NFR-007` | **Independent Deployability** | A change in a single repository (`fe`, `be`, `job-prep-service`) must build, test, and deploy independently without forcing redeployment of unchanged services. | **Planned** |
| `NFR-008` | **Reproducibility from Spec** | `specs/system/` + `specs/domains/` must be updated on every delivered change so any service can be rebuilt solely from specifications. | **Active Policy** |
