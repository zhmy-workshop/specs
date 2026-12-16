---
id: EPIC-003
title: Core Backend, Admin Login & Order Management
status: draft
source_signals:
  - SIG-001
target_repos:
  - be
  - fe
  - deploy
living_docs_to_update:
  - system/01-hld.md
  - system/02-architecture.md
  - system/05-test-plan.md
  - system/06-devops-plan.md
  - domains/admin-auth/requirements.md
  - domains/admin-auth/design.md
  - domains/admin-auth/contracts.md
  - domains/admin-auth/test-cases.md
  - domains/order-management/requirements.md
  - domains/order-management/design.md
  - domains/order-management/contracts.md
  - domains/order-management/test-cases.md
owner: "@zhy1co"
date: 2026-12-16
---

# EPIC-003: Core Backend, Admin Login & Order Management

> **Lifecycle Note:** Planned future delta. Once delivered, promote finalized stack/schema/API details into `system/` and `domains/` and move this file to `02-explore/archive/`.

## Goal
Stand up the independent `be` repository and Admin Portal views in `fe` so buyers' Web Shop & 3D Map Studio orders are persisted reliably, workshop staff can log in securely with RBAC (`ADMIN` / `OPERATOR`), and orders progress through a strict audited lifecycle.

## Scope
### In Scope
- Backend repository (`be`) bootstrap, Primary DB schema, and Object Storage integration for `job-spec.json`.
- Admin Login (`/admin/login`), session/JWT auth with rate limiting, and `ADMIN` / `OPERATOR` roles.
- Order creation API (`POST /api/v1/orders`) connected to `fe` Order Drawer / Checkout.
- Admin Orders Dashboard in `fe` (list, filter, inspect map/product config, transition order status with audit log).
- Initial `deploy` repository with `docker-compose.yml` to run `fe` + `be` + DB + MinIO together locally.

### Out of Scope (for now)
- Automated remote 3D slicing / CNC G-code worker (covered by `EPIC-004`).
- Online credit card gateway integration.

## Stories & Tasks

### STORY-007: Core Backend Bootstrap & Admin Authentication
**As a** workshop administrator, **I want** a secure login portal backed by `be`, **so that** only authorized staff can view customer orders and manage the workshop.

- [ ] `TASK-021`: Choose & document `be` tech stack and DB in `system/07-adr/ADR-003-*.md`, initialize `be` repo + CI
- [ ] `TASK-022`: Implement `AdminUser`, `AdminSession`, password hashing, rate-limited `/api/v1/admin/auth/*` endpoints, and RBAC middleware
- [ ] `TASK-023`: Build `/admin/login` and protected Admin shell in `fe`

### STORY-008: Order Persistence & Admin Order Management Dashboard
**As a** workshop operator, **I want** all Web Shop & 3D Map orders stored in one dashboard with clear status transitions, **so that** nothing is lost and every custom map includes its job spec.

- [ ] `TASK-024`: Implement `Order`, `OrderItem`, `OrderStatusEvent` models and enforced state machine in `be`
- [ ] `TASK-025`: Store attached custom map `job-spec.json` in Object Storage on order creation and wire `fe` Order Drawer → `POST /api/v1/orders`
- [ ] `TASK-026`: Build Admin Orders Dashboard in `fe` (filters, order detail view, status transitions, workshop notes)
- [ ] `TASK-027`: Create `deploy` repo with `docker-compose.yml` packing `fe`, `be`, DB, and MinIO into 1 local/deployable system

## Linked Governance & Outcomes
- Govern: _TBD (`GOV-NNN`)_
- Evolve: _TBD (`EVO-NNN`)_
