# Domain Contracts — Order Management (`order-management`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

## Public Order Endpoints (`be` — Planned)

| Method | Path | Description | Auth |
|---|---|---|---|
| `POST` | `/api/v1/orders` | Create new order from checkout payload + optional custom map job spec | Public |
| `GET` | `/api/v1/orders/{orderNumber}/status?token=...` | Buyer read-only status lookup | Tracking Token |

## Admin Order Management Endpoints (`be` — Planned)

| Method | Path | Description | Auth |
|---|---|---|---|
| `GET` | `/api/v1/admin/orders` | List/filter orders (`?status=&q=&page=`) | `ADMIN` / `OPERATOR` |
| `GET` | `/api/v1/admin/orders/{id}` | Full order detail, line items, status history, fabrication artifact links | `ADMIN` / `OPERATOR` |
| `PATCH` | `/api/v1/admin/orders/{id}/status` | Transition order status `{ toStatus, note, trackingCode? }` | `ADMIN` / `OPERATOR` |
| `POST` | `/api/v1/admin/orders/{id}/dispatch-prep` | Enqueue fabrication preparation job for eligible order items | `ADMIN` / `OPERATOR` |

## Error Codes
- `400 INVALID_TRANSITION` — Requested status transition violates the order state machine.
- `404 ORDER_NOT_FOUND` — Order ID/number does not exist.
