# Deployment Topology

> Living diagram — update whenever hosting, services, or network boundaries change.

```mermaid
flowchart LR
    subgraph Cloud["Cloud / Web Hosting"]
        CDN["Static Host / Reverse Proxy"]
        FE["fe (Vite SPA Build)"]
        BE["be Container (Planned)"]
        DB[("PostgreSQL (Planned)")]
        Q[["Redis / RabbitMQ (Planned)"]]
        OBJ[("S3 / MinIO (Planned)")]
    end

    subgraph WorkshopLAN["Workshop Local Machine (Separate PC / Server)"]
        Worker["job-prep-service Container / Daemon"]
        Slicer["Slicer / CAM CLI Tools"]
        Printer["3D Printer(s)"]
        CNC["CNC Router / Laser"]
    end

    CDN --> FE
    CDN --> BE
    BE --> DB
    BE --> Q
    BE --> OBJ

    Worker -- "Outbound TLS (no inbound port needed)" --> Q
    Worker -- "Outbound TLS" --> OBJ
    Worker -- "Outbound TLS" --> BE
    Worker --> Slicer
    Slicer -. "Local LAN / USB / SD" .-> Printer
    Slicer -. "Local LAN / USB" .-> CNC
```

