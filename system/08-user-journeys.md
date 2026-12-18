# High-Level User Journeys — žmi_radionica (`zhmy_workshop`)

> **Status:** Living Source of Truth (E2E Testing Anchor)
> **Last Updated:** 2026-12-16
> **Purpose:** Defines every end-to-end user & workshop journey upfront so **Explore** (`journey:` tag in Epics/Stories) and **E2E Testing** ([`05-test-plan.md`](./05-test-plan.md)) always stay aligned on real user outcomes.

---

## Journey Catalog

| ID | Slug (`journey:` tag) | Primary Actor | Domains Touched | Status | Linked E2E Tests |
|---|---|---|---|---|---|
| `UJ-001` | `configure-map` | Buyer | `map-studio` | **Live (v1)** | `E2E-001`, `E2E-002` |
| `UJ-002` | `export-fabrication-files` | Operator | `map-studio` | **Live (v1)** | `E2E-001`, `TC-MAP-001..004` |
| `UJ-003` | `browse-and-checkout` | Buyer | `web-shop`, `map-studio`, `order-management` | **Planned** | `E2E-003` |
| `UJ-004` | `admin-login` | Admin / Operator | `admin-auth` | **Planned** | `E2E-003`, `TC-AUTH-001..004` |
| `UJ-005` | `manage-and-fulfill-order` | Admin / Operator | `admin-auth`, `order-management` | **Planned** | `E2E-003`, `E2E-004` |
| `UJ-006` | `remote-job-prep` | Remote Worker (`job-prep-service`) + Operator | `order-management`, `job-prep-and-fabrication` | **Planned** | `E2E-004`, `E2E-005` |
| `UJ-007` | `track-order` | Buyer | `order-management` | **Planned** | `TC-ORD-005` |

---

## Detailed Journey Definitions (E2E Focus)

### `UJ-001` (`configure-map`) — Buyer Configures & Previews a Framed 3D/CNC Map *(Live v1)*
- **Actor:** Buyer (`SR` or `EN`, `RSD` or `EUR`)
- **Entry Point:** Public storefront (`fe`)
- **Happy Path:**
  1. Buyer selects language (`SR`/`EN`) and currency (`RSD`/`EUR`).
  2. Buyer picks a curated preset (e.g., *Planina Tara* or *Beograd — Kalemegdan*) or searches any address via Nominatim.
  3. Buyer switches between **Terrain** and **City** mode and frames the desired area inside the aspect-locked viewfinder.
  4. Buyer selects frame size (`20×20`..`40×50 cm`), wood finish, relief material (`3D PLA` / `CNC Beech`), and custom plaque text.
  5. Live 3D preview renders the framed relief and updates estimated price.
- **Key Edge Cases for E2E:**
  - Overpass mirrors down → automatic fallback to OSM API 0.6 `/map` (real city renders).
  - All external geo APIs offline → deterministic procedural fallback with visible warning badge.
  - Switching frame size updates viewfinder aspect ratio without breaking bounds.

### `UJ-002` (`export-fabrication-files`) — Operator Exports Production Files *(Live v1)*
- **Actor:** 3D Print / CNC Operator
- **Entry Point:** Map Studio Export Panel (`fe`)
- **Happy Path:**
  1. Operator configures or loads a customer's map parameters.
  2. Operator downloads Binary `.STL`, 16-bit Grayscale `.PNG` heightmap, Layered `.SVG`, and Workshop Job Sheet `.JSON`.
- **E2E Verification Focus:**
  - Exact physical millimeter dimensions matching frame inner insert (`180×180`..`460×360 mm`).
  - Valid binary headers (`.STL` byte count `84 + N*50`, `.PNG` `IHDR` 16-bit grayscale, `.SVG` `mm` units, valid `.JSON` cut list with `rabbetClearanceMm: 0.5`).

### `UJ-003` (`browse-and-checkout`) — Buyer Browses Web Shop & Places Order *(Planned)*
- **Actor:** Buyer
- **Entry Point:** Public Web Shop (`fe` + `be`)
- **Happy Path:**
  1. Buyer browses categories (Framed 3D Maps, Wooden & 3D Toys, Custom 3D Prints, Custom Kids Furniture).
  2. Buyer adds a standard product and/or a configured 3D Map (with attached `job-spec.json`) to cart.
  3. Buyer enters Serbian shipping details, selects courier (`Post Express` / `DExpress` / `Local Pickup`) and payment (`Pouzećem` / `Uplatnica / IPS QR`).
  4. `be` validates authoritative server-side pricing, creates order (`NEW`), stores `job-spec.json` in Object Storage, and returns `orderNumber` + tracking link.
- **E2E Verification Focus:** Tampered client prices are ignored; order persists in `be` and appears in Admin Dashboard.

### `UJ-004` (`admin-login`) — Staff Authenticates into Admin Portal *(Planned)*
- **Actor:** Workshop Admin / Operator
- **Entry Point:** `/admin/login` (`fe` + `be`)
- **Happy Path:**
  1. Staff enters credentials and signs in; `be` issues `HttpOnly` session/JWT cookie.
  2. Staff accesses protected `/admin/orders` view; `OPERATOR` cannot access `ADMIN`-only actions.
  3. Logout revokes session immediately.
- **E2E Verification Focus:** Unauthenticated access to `/admin/*` redirects to login and API returns `401`; brute-force triggers `429`.

### `UJ-005` (`manage-and-fulfill-order`) — Admin Reviews, Approves & Ships Order *(Planned)*
- **Actor:** Workshop Admin / Operator
- **Entry Point:** `/admin/orders` (`fe` + `be`)
- **Happy Path:**
  1. Admin filters incoming `NEW` orders, opens order detail, inspects custom map `job-spec.json` / product variants.
  2. Admin transitions `NEW → CONFIRMED` and clicks **Dispatch to Prep** (for custom fabrication items).
  3. Once `READY_FOR_FABRICATION`, operator downloads production files, fabricates/frames item, and progresses `IN_FABRICATION → PACKED → SHIPPED → DELIVERED` with audit notes.
- **E2E Verification Focus:** Illegal state transitions return `400`; every transition is logged in `OrderStatusEvent`.

### `UJ-006` (`remote-job-prep`) — Remote Machine Prepares Printer/CNC Files *(Planned)*
- **Actor:** `job-prep-service` (Remote Workshop PC) + Operator
- **Entry Point:** Job Queue + Object Storage + `be` Worker API
- **Happy Path:**
  1. `be` enqueues `FabricationJobRequested` message.
  2. Remote `job-prep-service` pulls job outbound-only, downloads `job-spec.json`, generates/slices production artifacts, uploads outputs with SHA-256 checksums, and marks job `READY_FOR_FABRICATION`.
  3. Artifacts become immediately downloadable in Admin Orders UI.
- **E2E Verification Focus:** Simulated worker crash/disconnect retries cleanly on reconnect without corrupting outputs; offline worker shows `OFFLINE` heartbeat badge in Admin UI.

### `UJ-007` (`track-order`) — Buyer Tracks Order Status *(Planned)*
- **Actor:** Buyer (Guest)
- **Entry Point:** Public order tracking link (`/orders/{orderNumber}?token=...`)
- **Happy Path:** Buyer opens tracking link and sees sanitized current order status & courier tracking code without logging in.
- **E2E Verification Focus:** Missing or invalid token returns `401/403`; internal workshop notes are never exposed.
