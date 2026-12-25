# Spec Ontology Manager — Control Plane Report

> **Ontology:** `zhmy-workshop-unity-spec-ontology` · **Status:** VALID (0 errors)
> **Graph Size:** **189** Nodes · **365** Typed Edges

## 1. Knowledge Tiers (Databricks Modeled vs. Learned)

| Knowledge Tier | Node Count | Meaning |
|---|---|---|
| **Modeled (`certified` / `planned`)** | **135** | Governed Domains, Actors, Repos, Entities, Actions, Contracts, Journeys, Reqs, Tests, ADRs |
| **Learned (`candidate` / `observed`)** | **42** | Real-world Signals (`SIG-*`) & Production/Workshop Evolve logs (`EVO-*`) |
| **Active Deltas (`in-flight`)** | **12** | Active Change packages (`CHG-*`), Epics (`EPIC-*`), and Govern Tasks (`TASK-*`) |

## 2. Governance & Coverage Health Metrics

| Metric | Score | Target |
|---|---|---|
| **Live Functional Requirement Test Coverage** | **71%** | 100% |
| **Total Functional Requirement Test Coverage** | **71%** | 100% as planned domains go live |
| **User Journey E2E Coverage (`UJ-*` -> `E2E-*/TC-*`)** | **100%** | 100% |
| **Contract Producer/Consumer Lineage** | **100%** | 100% |
| **Open Learned Signals Pending Explore** | **34** | Triage regularly |

## 3. Automated Ontology Insights

- **[INFO · `requirement-coverage`]** 12 of 41 functional requirements do not yet have a dedicated TC-* test case: REQ-AUTH-002, REQ-FAB-007, REQ-MAP-001, REQ-MAP-005, REQ-MAP-010, REQ-MAP-011, REQ-MAP-012, REQ-ORD-004, REQ-ORD-006, REQ-SHOP-001, REQ-SHOP-002, REQ-SHOP-006
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:map-studio has 17 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-007: Add custom predefined icon markers (star, pin, home, heart) for homes and points of interest | SIG-016: Add address field to color a specific house/building on the map | SIG-017: Add button to manually select a building/object when address is not found | SIG-018: Sports pitches from OpenStreetMap are not shown on the city map | SIG-019: Large public parking lots with lanes are not shown on the city map | SIG-020: Separate relief height and city objects height into distinct options | SIG-023: Remove DEM+OSM words from the 3D map model view | SIG-024: Remove technical stats strip below map preview (dimensions, triangles, elevation) | SIG-025: Movement hint (right click for rotation) should not cover the 3D model | SIG-026: Rename "material" label to "color" for natural colors vs. one color option | SIG-028: Guard 3D preview decoder against corrupted base64 or non-finite floats | SIG-029: Align plaque title and subtitle max lengths between UI input, 3D canvas, and backend | SIG-030: Proxy place search through backend for user privacy and Nominatim rate limits | SIG-033: Fix be test timeout in maps.test.ts and Node 22 scrypt assertion in auth.test.ts | SIG-034: Render Preview3D on demand instead of continuous requestAnimationFrame loop | SIG-035: Cap max map bbox and fix elevation.ts z=8 tile-explosion DoS | SIG-037: Add HTTP gzip/brotli compression, quantized cache keys, and pre-baked preset previews)
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:admin-auth has 4 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-008: Build Admin UI for workshop orders, fabrication files, and job monitoring | SIG-031: Remediate npm audit dependency vulnerabilities in backend (be) | SIG-032: Add HTTP security headers middleware (@fastify/helmet) to backend (be) | SIG-036: Fix auth.ts Argon2id timing enumeration, sync event-loop stall, and session cleanup)
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:web-shop has 10 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-009: Simplify storefront UI for shoppers and gate extended customization for committed shoppers | SIG-010: Prepare 3D-printable figurines from uploaded images as a new workshop service | SIG-011: Send email confirmation link before finalizing user profile creation | SIG-012: Clicking username/name opens a new tab to change password | SIG-014: Website should be properly scaled for mobile devices | SIG-015: Replace Planina Tara hero 2D picture with side-by-side comparison per map type | SIG-021: Missing payment mock step after clicking "Naruči" | SIG-038: Add FinOps spend guardrails for paid external generation APIs (Meshy.ai / SIG-010) | SIG-039: Persist shopping cart across reloads and prevent empty-layer or duplicate orders | SIG-040: Storefront UX feedback and accessibility fixes (search, OrderDrawer, sliders, AuthModal))
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:order-management has 2 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-013: Show user order list with status and option to pay again if declined | SIG-022: Show snapshot of the 3D model in order details)
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:job-prep-and-fabrication has 1 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-027: Align inner frame dimensions with Bambu Lab 25x25 cm printing plate)

## 4. Node Inventory by Type

| Node Type | Count |
|---|---|
| `Requirement` | 49 |
| `Signal` | 40 |
| `TestCase` | 33 |
| `Entity` | 13 |
| `Contract` | 9 |
| `Action` | 7 |
| `UserJourney` | 7 |
| `Epic` | 6 |
| `Domain` | 5 |
| `Repository` | 5 |
| `Actor` | 4 |
| `Task` | 4 |
| `ADR` | 3 |
| `Evolve` | 2 |
| `Story` | 2 |

## 5. Core Domain-to-Repository Semantic Map

```mermaid
flowchart LR
    Repo_fe["Repo:fe (live)"]
    Repo_be["Repo:be (planned)"]
    Repo_job_prep_service["Repo:job-prep-service (planned)"]
    Domain_map_studio(["Framed 3D & CNC Map Studio (live)"])
    Domain_web_shop(["Web Shop (Catalog, Cart & Serbian Checkout) (planned)"])
    Domain_admin_auth(["Admin Login & RBAC (planned)"])
    Domain_order_management(["Order Management & Fulfillment (planned)"])
    Domain_job_prep_and_fabrication(["Remote Job Prep & Printer/CNC Fabrication (planned)"])
    Repo_fe --> Domain_map_studio
    Repo_fe --> Domain_web_shop
    Repo_fe --> Domain_admin_auth
    Repo_fe --> Domain_order_management
    Repo_be --> Domain_map_studio
    Repo_be --> Domain_web_shop
    Repo_be --> Domain_admin_auth
    Repo_be --> Domain_order_management
    Repo_be --> Domain_job_prep_and_fabrication
    Repo_job_prep_service --> Domain_job_prep_and_fabrication
    Repo_job_prep_service --> Domain_map_studio
```
