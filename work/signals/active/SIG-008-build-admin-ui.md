---
id: SIG-008
title: Build Admin UI for workshop orders, fabrication files, and job monitoring
type: idea
status: enriched
reported_by: "@zhy1co"
date: 2026-12-24
area: admin-portal
domain: admin-auth
actor: admin
---

# SIG-008: Build Admin UI for workshop orders, fabrication files, and job monitoring

## What did we observe? (Problem or Idea)
Currently there is no dedicated Admin UI for managing incoming orders, dispatching fabrication prep jobs, inspecting custom map/product specifications, or downloading production files (`.STL`, `16-bit .PNG`, `.SVG`, `.JSON`) securely. All workshop controls should live inside an authenticated Admin Portal (`/admin/*`) separate from the public buyer storefront.

**Proposed direction:**
1. Protected `/admin/login` and `/admin/*` routes backed by `admin-auth` (role-aware: `ADMIN` vs `OPERATOR`).
2. **Orders Dashboard** (`/admin/orders`): filter by status (`NEW`, `CONFIRMED`, `READY_FOR_FABRICATION`, `IN_FABRICATION`, `PACKED`, `SHIPPED`, `DELIVERED`), inspect `job-spec.json` / customer notes, transition order states with audit log.
3. **Fabrication & File Access**: trigger **Dispatch to Prep** (`job-prep-service`), monitor remote worker heartbeat (`ONLINE` / `OFFLINE`), and download generated full-resolution STL / 16-bit PNG / SVG / cutout files privately.
4. **Catalog & Pricing Management** (later iteration): adjust frame sizes, wood finishes, material pricing, and preset locations without code changes.

## Who is affected?
- **Workshop Admin / Owner** (reviews orders, approves pricing, monitors workshop status)
- **3D Print / CNC Operator** (downloads production artifacts, tracks fabrication queue and status transitions)

## Why does it matter?
Separating internal workshop operations into a dedicated Admin UI is essential both to keep the buyer experience simple (`SIG-009`) and to lock full-resolution fabrication tools/exports behind authentication (`SIG-006`).

## Evidence / Examples
- Directly corresponds to `EPIC-003` (`admin-auth` and `order-management`), `EPIC-004` (`job-prep-and-fabrication`), and user journeys `UJ-004`, `UJ-005`, `UJ-006`.
- Works in tandem with `SIG-006` (moving STL/PNG/SVG exporters off the public storefront).

## Next Step
- [ ] Review in `02-explore/` and break down Iteration 1 of `EPIC-003` (`/admin/login` + `/admin/orders` UI shell & mock/API contract)
