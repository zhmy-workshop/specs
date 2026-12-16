# ADR-002: Dedicated Remote Job Preparation Service for Printer & CNC Processing

- **Status:** Accepted
- **Date:** 2026-12-16
- **Owners:** `@zhy1co`

## Context
Orders placed in the Web Shop (especially custom 3D printed / CNC framed maps and bespoke 3D prints) require heavy geometry generation, slicing, CAM/G-code preparation, or file conversion. This processing may run on a separate, dedicated workshop machine with stronger CPU/storage or direct access to slicer/CAM CLI tools and workshop hardware.

## Decision
Create a dedicated, independent `job-prep-service` worker rather than running fabrication processing inside the main `be` API server:
- `be` enqueues fabrication jobs onto a **Job Queue** and stores input job specs in **Shared Object Storage**.
- `job-prep-service` runs on a separate machine, connects outbound-only to pull jobs, executes processing, uploads production-ready files back to Object Storage, and updates job status via `be`.

## Consequences
### Positive
- Heavy CPU/memory fabrication tasks never slow down or crash the Web Shop or Admin API.
- `job-prep-service` can use specialized tools/languages (Python, C++, slicer/CAM CLIs) independent of `be`'s tech stack.
- Naturally supports running on a remote workshop PC with offline/reboot resilience.

### Negative / Trade-offs
- Introduces asynchronous infrastructure (Job Queue + Object Storage) and eventual consistency in order prep status.
- Requires retry/idempotency handling and worker heartbeat monitoring.

## Alternatives Considered
- **Processing inside `be`:** Rejected because heavy CAD/slicing jobs block API threads and cannot easily run on a separate workshop machine.
- **Browser-only export (v1):** Works for single-operator manual export today, kept in `fe` for instant preview/export, but insufficient for automated multi-order server/remote workshop pipelines.
