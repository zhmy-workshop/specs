# Domain Requirements — Remote Job Prep & Fabrication (`job-prep-and-fabrication`)

> **Status:** Planned / Future
> **Last Updated:** 2026-12-16
> **Owner Repo(s):** `job-prep-service`, `be` (queue & status API), future `printer-service`, `cnc-service`

---

## Functional Requirements

| ID | Priority | Requirement | Status |
|---|---|---|---|
| `REQ-FAB-001` | Must | `job-prep-service` runs independently (including on a separate workshop PC/server) and pulls pending fabrication jobs asynchronously from the shared Job Queue / API. | **Planned** |
| `REQ-FAB-002` | Must | For each job, download the order's input specification (`job-spec.json` and/or customer files) from Shared Object Storage. | **Planned** |
| `REQ-FAB-003` | Must | Process the job according to `targetProcess` (`3d-print` or `cnc` / `laser`) to produce machine-ready outputs (`.STL`, sliced `.gcode`/`.3mf`, 16-bit `.PNG` heightmap, layered `.SVG`/`.DXF`, wood cut sheet). | **Planned** |
| `REQ-FAB-004` | Must | Upload processed artifacts to Shared Object Storage under deterministic versioned paths (`orders/{orderId}/jobs/{jobId}/...`) and report `READY_FOR_FABRICATION` (with artifact URLs + metadata like estimated print/carve time) back to `be`. | **Planned** |
| `REQ-FAB-005` | Must | On processing error, capture diagnostic logs/error reason, report `PREP_FAILED` to `be`, and support safe idempotent retry without corrupting prior attempts. | **Planned** |
| `REQ-FAB-006` | Should | Send periodic worker heartbeat (`workerId`, `capabilities: ["3d-print-slicer", "cnc-cam"]`, `status: idle | busy`) so Admin UI shows whether the remote machine is online. | **Planned** |
| `REQ-FAB-007` | Could | Future `printer-service` / `cnc-service` adapters send ready files directly to local workshop 3D printers or CNC controllers and stream completion status back to `be`. | **Future** |
