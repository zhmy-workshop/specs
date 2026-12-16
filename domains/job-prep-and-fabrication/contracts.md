# Domain Contracts — Remote Job Prep & Fabrication (`job-prep-and-fabrication`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

## 1. Queue Message Contract (`FabricationJobRequested`)

Published by `be` when an order item is dispatched for preparation:

```json
{
  "schemaVersion": "1.0",
  "jobId": "job_01J...",
  "orderId": "ord_01J...",
  "orderNumber": "ZMI-2026-0001",
  "orderItemId": "item_01J...",
  "attempt": 1,
  "targetProcess": "3d-print | cnc | laser",
  "inputSpecStorageKey": "orders/ZMI-2026-0001/inputs/job-spec.json",
  "requestedAt": "2026-12-16T14:00:00.000Z"
}
```

## 2. Worker ↔ `be` Callback API (`ServiceToken` Auth)

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/v1/worker/heartbeat` | Report `{ workerId, capabilities[], state: "idle" \| "busy", version }` |
| `POST` | `/api/v1/worker/jobs/{jobId}/claim` | Mark job `PROCESSING` and acquire/extend lease |
| `POST` | `/api/v1/worker/jobs/{jobId}/complete` | Report `READY_FOR_FABRICATION` with `outputArtifacts[]` and `metrics` |
| `POST` | `/api/v1/worker/jobs/{jobId}/fail` | Report `FAILED` with `{ retryable, errorCode, errorMessage }` |

## 3. Object Storage Key Layout
- Inputs: `orders/{orderNumber}/inputs/job-spec.json`
- Outputs: `orders/{orderNumber}/jobs/{jobId}/attempt-{attempt}/{filename}`
