# Domain Design — Remote Job Prep & Fabrication (`job-prep-and-fabrication`)

> **Status:** Planned / Future
> **Last Updated:** 2026-12-16

## Purpose & Boundaries
Isolates CPU/disk-heavy CAD, meshing, slicing, and CAM preparation onto a dedicated worker (`job-prep-service`) that can run on a separate machine in the workshop or cloud, cleanly decoupled from the Web Shop and Core Backend (`be`).

## Core Entities *(Planned)*
- `FabricationJob`:
  - `jobId`, `orderId`, `orderItemId`, `attempt`
  - `targetProcess`: `3d-print` | `cnc` | `laser`
  - `status`: `QUEUED` | `CLAIMED` | `PROCESSING` | `READY_FOR_FABRICATION` | `FAILED`
  - `inputSpecKey`: Object Storage key for `job-spec.json`
  - `outputArtifacts[]`: `{ type, filename, storageKey, sizeBytes, sha256 }`
  - `metrics`: `{ processingDurationMs, estimatedPrintMinutes?, filamentGrams?, triangleCount? }`
  - `errorMessage?`, `workerId?`, `startedAt?`, `completedAt?`

## Processing Flow (Remote Machine)
1. Worker authenticates outbound-only using its `ServiceToken` (`domains/admin-auth`).
2. Worker pulls/claims next job with a visibility timeout / lease (if workshop PC loses power, lease expires and job returns to queue).
3. Worker downloads `inputSpecKey` from Object Storage into a clean temporary working directory.
4. Worker runs pipeline (`3d-print` → STL/slicer CLI; `cnc` → 16-bit heightmap / SVG / DXF / toolpath CAM).
5. Worker verifies output integrity (non-empty, manifold/valid headers, checksum), uploads outputs to Object Storage, and posts completion callback to `be`.
6. Temp directory is cleaned up.
