# Domain Requirements — Order Management (`order-management`)

> **Status:** Planned (v1 local browser Order Drawer exists in `fe`)
> **Last Updated:** 2026-12-16
> **Owner Repo(s):** `be` (Order API & State Machine), `fe` (Admin Orders Dashboard)

---

## Functional Requirements

| ID | Priority | Requirement | Status |
|---|---|---|---|
| `REQ-ORD-001` | Must | Persist submitted customer orders with unique human-readable order number (e.g., `ZMI-2026-0001`), customer shipping/contact details, line items, and attached custom fabrication specs (`job-spec.json`). | **Planned** |
| `REQ-ORD-002` | Must | Enforce an explicit order lifecycle state machine (`NEW → CONFIRMED → QUEUED_FOR_PREP → IN_PREP → READY_FOR_FABRICATION → IN_FABRICATION → PACKED → SHIPPED → DELIVERED`, plus `CANCELLED` / `PREP_FAILED`). | **Planned** |
| `REQ-ORD-003` | Must | Record an immutable audit log of every status transition (who changed it, timestamp, optional workshop note). | **Planned** |
| `REQ-ORD-004` | Must | Provide an Admin Orders Dashboard in `fe` to filter/search orders by status, date, product type, or order number, view attached map/product specs, download fabrication artifacts, and update order status. | **Planned** |
| `REQ-ORD-005` | Must | Allow an admin (or automated rule upon payment confirmation) to dispatch an order item to `job-prep-service` via the fabrication job queue. | **Planned** |
| `REQ-ORD-006` | Should | Send instant notification to the workshop on new orders (`TBD`: email / Telegram / Viber webhook) and confirmation to the buyer. | **Planned** |
| `REQ-ORD-007` | Should | Allow buyers to check read-only order status using `orderNumber` + secure tracking token without logging in. | **Planned** |
