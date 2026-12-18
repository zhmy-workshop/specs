---
id: EPIC-004
title: Remote Job Preparation Service & Printer/CNC Pipeline
status: draft
source_signals:
  - SIG-001
target_repos:
  - job-prep-service
  - be
  - fe
  - deploy
living_docs_to_update:
  - system/01-hld.md
  - system/02-architecture.md
  - system/03-diagrams/order-to-fabrication-flow.mmd
  - system/03-diagrams/deployment-topology.mmd
  - system/05-test-plan.md
  - system/06-devops-plan.md
  - domains/job-prep-and-fabrication/requirements.md
  - domains/job-prep-and-fabrication/design.md
  - domains/job-prep-and-fabrication/contracts.md
  - domains/job-prep-and-fabrication/test-cases.md
owner: "@zhy1co"
date: 2026-12-16
---

# EPIC-004: Remote Job Preparation Service & Printer/CNC Pipeline

> **Lifecycle Note:** Planned future delta. Once delivered, promote finalized queue/storage/worker contracts into `system/` and `domains/` and move this file to `02-explore/archive/`.

## Goal
Offload heavy 3D printing and CNC file preparation onto an independent `job-prep-service` that can run on a separate workshop machine, automatically turning queued orders into verified production-ready artifacts (`.STL`, sliced `.gcode`/`.3mf`, 16-bit `.PNG` heightmaps, `.SVG`/`.DXF`) stored in shared Object Storage.

## Scope
### In Scope
- Job Queue setup (`be` producer + `job-prep-service` outbound-only consumer).
- Scoped `ServiceToken` authentication and worker heartbeat reporting (`ONLINE`/`OFFLINE` indicator in Admin UI).
- `job-prep-service` repository: downloads `job-spec.json` from Object Storage, generates/slices production outputs, uploads versioned artifacts with SHA-256 checksums, and updates order status (`READY_FOR_FABRICATION` or `PREP_FAILED`).
- Admin UI button to dispatch or retry fabrication prep and download generated artifacts.

### Out of Scope (for now)
- Direct live machine control (`printer-service` / `cnc-service` direct G-code streaming — future follow-up Epic).

## Stories & Tasks

### STORY-009: Queue Dispatch & Worker Infrastructure
**As a** workshop administrator, **I want** `be` to dispatch fabrication jobs to a queue and monitor whether the remote workshop PC is online, **so that** processing never slows down the Web Shop and survives workshop PC reboots.

- [ ] `TASK-028`: Add Job Queue to `deploy` & `be`, implement `POST /api/v1/admin/orders/{id}/dispatch-prep`
- [ ] `TASK-029`: Implement `ServiceToken` auth and `/api/v1/worker/*` heartbeat/claim/complete/fail endpoints in `be`

### STORY-010: Independent `job-prep-service` Worker
**As a** 3D print / CNC operator, **I want** a dedicated worker running on our workshop machine to automatically prepare order files, **so that** every confirmed order is ready to print or carve with minimal manual prep.

- [ ] `TASK-030`: Initialize `job-prep-service` repo with outbound queue/API client, lease handling, and clean temp-dir workspace
- [ ] `TASK-031`: Implement 3D print & CNC artifact generation/slicing pipeline + checksum upload to Object Storage
- [ ] `TASK-032`: Surface generated fabrication artifacts, worker health status, and Retry button in `fe` Admin Orders UI

## Linked Governance & Outcomes
- Govern: _TBD (`GOV-NNN`)_
- Evolve: _TBD (`EVO-NNN`)_
