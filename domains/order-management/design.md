# Domain Design — Order Management (`order-management`)

> **Status:** Planned
> **Last Updated:** 2026-12-16

## Purpose & Boundaries
`order-management` is the authoritative ledger of customer orders, fulfillment statuses, and the bridge between buyer checkout (`web-shop`) and workshop processing (`job-prep-and-fabrication`).

## Order State Machine

```mermaid
stateDiagram-v2
    [*] --> NEW
    NEW --> CONFIRMED: Admin / Payment confirmed
    NEW --> CANCELLED
    CONFIRMED --> QUEUED_FOR_PREP: Dispatch to job-prep-service
    CONFIRMED --> IN_FABRICATION: Standard stock item (no prep needed)
    CONFIRMED --> CANCELLED
    QUEUED_FOR_PREP --> IN_PREP: Worker picked up job
    IN_PREP --> READY_FOR_FABRICATION: Artifacts uploaded
    IN_PREP --> PREP_FAILED: Worker error
    PREP_FAILED --> QUEUED_FOR_PREP: Admin retry
    READY_FOR_FABRICATION --> IN_FABRICATION: Printing / CNC carving started
    IN_FABRICATION --> PACKED: QA passed & framed
    PACKED --> SHIPPED: Courier tracking added
    SHIPPED --> DELIVERED
```

## Core Entities *(Planned)*
- `Order`: `id`, `orderNumber`, `trackingToken`, `status`, `customerName`, `customerEmail`, `customerPhone`, `shippingAddress`, `deliveryMethod`, `paymentMethod`, `paymentStatus`, `totalRsd`, `currencyDisplayed`, `notes`, `createdAt`, `updatedAt`.
- `OrderItem`: `id`, `orderId`, `productId`, `productType`, `title`, `quantity`, `unitPriceRsd`, `configJson`, `jobSpecStorageKey`, `fabricationJobId`.
- `OrderStatusEvent`: `id`, `orderId`, `fromStatus`, `toStatus`, `actorType` (`ADMIN` | `SYSTEM` | `WORKER`), `actorId`, `note`, `createdAt`.
