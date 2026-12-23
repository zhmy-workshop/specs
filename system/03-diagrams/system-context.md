# System Context

> Living diagram — update whenever a service, repo, or external dependency is added or removed.

```mermaid
flowchart TB
    Buyer["Buyer (Browser)"]
    Admin["Workshop Admin / Operator (Browser)"]

    subgraph PublicWeb["Frontend (fe repo - Live v1)"]
        Storefront["Web Shop & 3D Map Studio"]
        AdminUI["Admin Portal (Planned)"]
    end

    subgraph ExternalGeo["External Geo Services (Live v1)"]
        Nominatim["OSM Nominatim Search"]
        Terrarium["AWS Terrarium DEM Tiles"]
        Overpass["OSM Overpass API"]
    end

    subgraph Backend["Core Backend (be repo - Planned)"]
        API["Core API (Catalog, Auth, Orders)"]
        DB[("Primary DB")]
        Queue[["Job Queue"]]
        Storage[("Object Storage (S3/MinIO)")]
    end

    subgraph WorkshopMachine["Remote Workshop Machine (Planned / Future)"]
        JobPrep["job-prep-service (STL / Slicer / CAM)"]
        PrinterSvc["printer-service (Future)"]
        CncSvc["cnc-service (Future)"]
        Machines["3D Printers & CNC Router"]
    end

    Buyer --> Storefront
    Admin --> AdminUI
    Storefront --> Nominatim
    Storefront --> Terrarium
    Storefront --> Overpass

    Storefront -. "Planned HTTPS API" .-> API
    AdminUI -. "Planned Authenticated API" .-> API
    API --> DB
    API --> Queue
    API --> Storage

    Queue -. "Pulls fabrication jobs" .-> JobPrep
    JobPrep -. "Reads spec / Uploads outputs" .-> Storage
    JobPrep -. "Reports job status" .-> API
    JobPrep -. "Future" .-> PrinterSvc
    JobPrep -. "Future" .-> CncSvc
    PrinterSvc -.-> Machines
    CncSvc -.-> Machines
```

