# Order-to-Fabrication Flow

> Living diagram — update whenever the order lifecycle, queue, or worker contract changes.

```mermaid
sequenceDiagram
    autonumber
    participant B as Buyer (fe)
    participant A as Admin (fe)
    participant BE as Core API (be)
    participant Q as Job Queue
    participant S as Object Storage
    participant JP as job-prep-service (Remote PC)
    participant M as Printer / CNC Operator

    B->>BE: Submit Order (map config / product + shipping)
    BE->>S: Store job-spec.json
    BE-->>B: Order Created (PENDING / CONFIRMED)

    A->>BE: Authenticate (Admin Login) & Approve Order for Prep
    BE->>Q: Enqueue FabricationJob (orderId, specUrl, targetProcess)

    JP->>Q: Pull next FabricationJob
    JP->>S: Download job-spec.json
    JP->>JP: Generate/Slice STL, 16-bit PNG, SVG, or G-code
    JP->>S: Upload production-ready artifacts
    JP->>BE: Update Job Status = READY_FOR_FABRICATION (+ artifact URLs)

    M->>BE: Fetch READY_FOR_FABRICATION job & artifacts
    M->>M: 3D Print / CNC Carve & Assemble Wood Frame
    M->>BE: Mark Order PACKED -> SHIPPED -> DELIVERED
```

