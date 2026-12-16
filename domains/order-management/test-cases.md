# Domain Test Cases — Order Management (`order-management`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

| Test ID | Linked Req | Given / Precondition | When / Action | Then / Expected Result | Type |
|---|---|---|---|---|---|
| `TC-ORD-001` | `REQ-ORD-001` | Valid checkout payload with custom map `job-spec.json` | `POST /api/v1/orders` | Order saved in DB (`NEW`), job spec stored in Object Storage, unique `orderNumber` returned | Integration |
| `TC-ORD-002` | `REQ-ORD-002`, `REQ-ORD-003` | Order in `NEW` status | Admin transitions `NEW → CONFIRMED` | Status updates and `OrderStatusEvent` audit entry is created with admin ID & timestamp | Integration |
| `TC-ORD-003` | `REQ-ORD-002` | Order in `NEW` status | Attempt illegal transition `NEW → SHIPPED` | Rejected with `400 INVALID_TRANSITION`; order remains `NEW` | Unit / Integration |
| `TC-ORD-004` | `REQ-ORD-005` | Order in `CONFIRMED` status with custom map item | Admin calls `POST /api/v1/admin/orders/{id}/dispatch-prep` | Fabrication job message published to queue and order transitions to `QUEUED_FOR_PREP` | Integration |
| `TC-ORD-005` | `REQ-ORD-007` | Existing order | Buyer calls status endpoint with wrong/missing token | Returns `401/403`; valid token returns sanitized status (no internal admin notes) | Integration |
