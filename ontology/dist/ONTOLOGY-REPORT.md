# Spec Ontology Manager — Control Plane Report

> **Ontology:** `zhmy-workshop-unity-spec-ontology` · **Status:** VALID (0 errors)
> **Graph Size:** **153** Nodes · **309** Typed Edges

## 1. Knowledge Tiers (Databricks Modeled vs. Learned)

| Knowledge Tier | Node Count | Meaning |
|---|---|---|
| **Modeled (`certified` / `planned`)** | **134** | Governed Domains, Actors, Repos, Entities, Actions, Contracts, Journeys, Reqs, Tests, ADRs |
| **Learned (`candidate` / `observed`)** | **12** | Real-world Signals (`SIG-*`) & Production/Workshop Evolve logs (`EVO-*`) |
| **Active Deltas (`in-flight`)** | **7** | Active Change packages (`CHG-*`), Epics (`EPIC-*`), and Govern Tasks (`TASK-*`) |

## 2. Governance & Coverage Health Metrics

| Metric | Score | Target |
|---|---|---|
| **Live Functional Requirement Test Coverage** | **71%** | 100% |
| **Total Functional Requirement Test Coverage** | **71%** | 100% as planned domains go live |
| **User Journey E2E Coverage (`UJ-*` -> `E2E-*/TC-*`)** | **100%** | 100% |
| **Contract Producer/Consumer Lineage** | **100%** | 100% |
| **Open Learned Signals Pending Explore** | **5** | Triage regularly |

## 3. Automated Ontology Insights

- **[INFO · `requirement-coverage`]** 12 of 41 functional requirements do not yet have a dedicated TC-* test case: REQ-AUTH-002, REQ-FAB-007, REQ-MAP-001, REQ-MAP-005, REQ-MAP-010, REQ-MAP-011, REQ-MAP-012, REQ-ORD-004, REQ-ORD-006, REQ-SHOP-001, REQ-SHOP-002, REQ-SHOP-006
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:map-studio has 2 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-006: Protect STL exports and move map generation logic into a backend service | SIG-007: Add custom predefined icon markers (star, pin, home, heart) for homes and points of interest)
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:admin-auth has 1 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-008: Build Admin UI for workshop orders, fabrication files, and job monitoring)
- **[ACTIONABLE · `learned-knowledge-hotspot`]** Domain:web-shop has 2 unpromoted Learned Signal(s) awaiting Explore promotion (SIG-009: Simplify storefront UI for shoppers and gate extended customization for committed shoppers | SIG-010: Prepare 3D-printable figurines from uploaded images as a new workshop service)

## 4. Node Inventory by Type

| Node Type | Count |
|---|---|
| `Requirement` | 49 |
| `TestCase` | 33 |
| `Entity` | 13 |
| `Signal` | 10 |
| `Contract` | 9 |
| `Action` | 7 |
| `UserJourney` | 7 |
| `Domain` | 5 |
| `Repository` | 5 |
| `Epic` | 5 |
| `Actor` | 4 |
| `ADR` | 2 |
| `Evolve` | 2 |
| `Task` | 2 |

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
    Repo_be --> Domain_web_shop
    Repo_be --> Domain_admin_auth
    Repo_be --> Domain_order_management
    Repo_be --> Domain_job_prep_and_fabrication
    Repo_job_prep_service --> Domain_job_prep_and_fabrication
    Repo_job_prep_service --> Domain_map_studio
```
