# Domain Test Cases — Remote Job Prep & Fabrication (`job-prep-and-fabrication`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

| Test ID | Linked Req | Given / Precondition | When / Action | Then / Expected Result | Type |
|---|---|---|---|---|---|
| `TC-FAB-001` | `REQ-FAB-001`..`004` | Valid `FabricationJobRequested` message in queue + `job-spec.json` in MinIO/S3 | Remote `job-prep-service` consumes job | Artifacts uploaded with valid SHA-256 checksums; `be` receives `complete` callback and marks order `READY_FOR_FABRICATION` | Integration |
| `TC-FAB-002` | `REQ-FAB-005` | Corrupted/invalid `job-spec.json` | Worker processes job | Worker reports `fail` (`retryable: false`), order moves to `PREP_FAILED`, error reason visible in Admin UI | Integration |
| `TC-FAB-003` | `REQ-FAB-001`, `REQ-FAB-005` | Worker killed mid-processing (simulated workshop PC power loss) | Lease timeout expires and worker restarts | Job is re-delivered, processed cleanly under `attempt + 1`, no corrupted artifacts left in storage | Integration |
| `TC-FAB-004` | `REQ-FAB-006` | Worker stops sending heartbeat beyond threshold | Admin opens Orders Dashboard | UI shows remote workshop machine status as `OFFLINE` | E2E |
