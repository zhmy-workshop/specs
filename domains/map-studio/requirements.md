# Domain Requirements — Framed 3D & CNC Map Studio (`map-studio`)

> **Status:** **Live (v1)** — Baseline captured from `fe`
> **Last Updated:** 2026-12-16
> **Owner Repo(s):** `fe` (v1 client-side), future `job-prep-service` (server-side batch generation)

---

## 1. Functional Requirements

| ID | Priority | Requirement | Status |
|---|---|---|---|
| `REQ-MAP-001` | Must | Buyers can search any global location via Nominatim or pick curated regional presets (`Tara`, `Beograd — Kalemegdan`, `Kopaonik`, `Novi Sad — Centar`, `Kanjon Uvca`, `Durmitor`). | **Live** |
| `REQ-MAP-002` | Must | An aspect-ratio-locked viewfinder on the Leaflet map synchronizes with the selected wooden frame's inner insert dimensions (`180×180`, `270×270`, `370×270`, `460×360 mm`). In City mode, dynamic Leaflet `minZoom` caps both width and height to ~4 km (auto-zooming when switching from Terrain mode). | **Live** |
| `REQ-MAP-003` | Must | Support **Terrain / Topographic Relief** mode using AWS Terrarium DEM elevation tiles with bilinear resampling, configurable smoothing (`0–4`), exaggeration, and deterministic procedural fallback when offline/rate-limited. | **Live** |
| `REQ-MAP-004` | Must | Support **City Map** mode using OpenStreetMap Overpass data (3 mirrors, latitude-aware `<= 4.5 km` window) with automatic secondary fallback to OSM API 0.6 `/map` (`0.012 × 0.016°` clamp) when Overpass mirrors fail, projecting and returning effective `qBounds` so models fill the frame edge-to-edge, configurable building height scale, and deterministic procedural fallback when all live endpoints are unavailable. | **Live** |
| `REQ-MAP-005` | Must | Render an interactive Three.js 3D orbit preview showing the mitered solid wood frame (`Natural Oak`, `Dark Walnut`, `Nordic Ash`, `Charcoal Stained Ash`), selected relief material (`3D PLA` variants or `CNC Carved Beech`), wireframe inspection toggle, frame visibility toggle, and live engraved plaque text (title + subtitle). | **Live** |
| `REQ-MAP-006` | Must | Export watertight Z-up Binary `.STL` in physical millimeters (`Z = 0` build plate bottom) compatible with Bambu Studio, PrusaSlicer, Cura, Aspire, and Fusion 360. | **Live** |
| `REQ-MAP-007` | Must | Export true 16-bit Grayscale `.PNG` heightmap (65,535 elevation levels) for stair-step-free 3D CNC relief carving. | **Live** |
| `REQ-MAP-008` | Must | Export true-millimeter layered `.SVG` (marching-squares elevation contours in Terrain mode; separated vector layers in City mode) for 2.5D CNC routing and laser cutting. | **Live** |
| `REQ-MAP-009` | Must | Export Workshop Job Sheet `.JSON` containing geographic bounds, real-world km size, approximate map scale, solid wood frame cut list, `+0.5 mm` rabbet clearance, fabrication parameters, and estimated RSD/EUR pricing. | **Live** |
| `REQ-MAP-010` | Should | Support optional `.DXF` export for direct CAD/CAM router workflows. | **Planned** (`EPIC-001` / `TASK-011`) |
| `REQ-MAP-011` | Should | Support multi-color AMS / filament-swap height band preview. | **Planned** (`EPIC-001` / `TASK-012`) |
| `REQ-MAP-012` | Should | Support optional STL chamfered edge / alignment lip for tighter wood frame rabbet seating. | **Planned** (`EPIC-001` / `TASK-013`) |
| `REQ-MAP-013` | Must | Provide unified **Option A** map layer toggles (`Elevation`, `Water`, `Greenery`, `Roads`, `3D Buildings ≤ 4 km`) fetching DEM + OSM in parallel and anchoring roads/buildings onto real slopes with flat-town relief damping. | **Live** (`EPIC-005` / `TASK-023`) |
| `REQ-MAP-014` | Must | Provide **Natural Painted Colors** vs **Single Material** preview toggle with vertex-colored elevation gradients, natural greenery (`park`, `garden`, `pitch`, `orchard`, `allotments`, `vineyard`, `wood`, `scrub`, `grassland`), vivid blue water, and grey roads/buildings. | **Live** (`EPIC-005` / `TASK-023`) |
| `REQ-MAP-015` | Should | Support optional **Water Cutout** punching rivers and lakes completely through to `Z = 0` with watertight vertical walls, glossy blue preview backing sheet, zeroed 16-bit PNG cutout pixels, and dedicated `#water-cutout` SVG vector path. | **Live** (`EPIC-005` / `TASK-023`) |

---

## 2. Catalog & Pricing Rules (Current v1 Baseline)

### Frame Sizes (`FRAME_SIZES`)
| ID | Label (`EN`) | Outer (mm) | Inner Insert (mm) | Border (mm) | Depth (mm) | Base Price (RSD) |
|---|---|---|---|---|---|---|
| `20x20` | 20 × 20 cm (Square S) | 220 × 220 | 180 × 180 | 20 | 26 | 4,900 |
| `30x30` | 30 × 30 cm (Square M) | 320 × 320 | 270 × 270 | 25 | 30 | 7,900 |
| `30x40` | 30 × 40 cm (Landscape) | 420 × 320 | 370 × 270 | 25 | 30 | 9,800 |
| `40x50` | 40 × 50 cm (Gallery L) | 520 × 420 | 460 × 360 | 30 | 34 | 13,900 |

### Wood Finishes (`WOOD_FINISHES`)
- `oak` (Natural Oak): `+0 RSD`
- `walnut` (Dark Walnut): `+1,200 RSD`
- `ash` (Nordic Ash): `+400 RSD`
- `charcoal` (Charcoal Stained Ash): `+900 RSD`

### Relief Materials (`RELIEF_MATERIALS`)
- `pla-ivory` (`3d-print`): `+0 RSD`
- `pla-sand` (`3d-print`): `+0 RSD`
- `pla-sage` (`3d-print`): `+300 RSD`
- `pla-slate` (`3d-print`): `+300 RSD`
- `cnc-beech` (`cnc`): `+2,400 RSD`

### Currency Display
- Base currency is `RSD`; approximate `EUR` conversion uses `Math.round(priceRsd / 117.2)`.
