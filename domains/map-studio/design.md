# Domain Design — Framed 3D & CNC Map Studio (`map-studio`)

> **Status:** **Live (v1)** — Baseline captured from `fe`
> **Last Updated:** 2026-12-16

---

## 1. Purpose & Boundaries
`map-studio` owns interactive geographic area selection, terrain/city data ingestion, 3D framed visualization, and millimeter-accurate fabrication file generation.

- **Owns:** Viewfinder bounds calculation, DEM/Overpass fetching & fallback, Z-up manifold mesh construction, `.STL` / 16-bit `.PNG` / `.SVG` / Job Sheet `.JSON` generation.
- **Delegates to `order-management` (Planned):** Persisting customer orders and dispatching remote fabrication jobs.

---

## 2. Core Data Structures (`fe/src/types/map.ts`)
- `GeoBounds`: `{ north, south, east, west }`
- `FabricationSettings`: `mode` (`terrain` | `city`), `frameSizeId`, `woodFinishId`, `reliefMaterialId`, `baseThicknessMm`, `maxReliefHeightMm`, `exaggeration`, `smoothing`, `resolution`, `contourLayers`, `buildingScale`, `plaqueTitle`, `plaqueSubtitle`, `showFrame`, `wireframe`.
- `TerrainGrid`: Row-major `Float32Array` elevation grid (row 0 = north), `minElevation`, `maxElevation`, `source` (`aws-terrarium` | `procedural-fallback`).
- `CityData`: Normalized `[0..1]` `buildings`, `roads` (`motorway` | `primary` | `secondary` | `residential`), `water`, `parks`, `source` (`osm-overpass` | `procedural-fallback`).

---

## 3. Fabrication Geometry Invariants
1. **Native Z-Up Physical Millimeters:** All geometry in `meshBuilder.ts` is generated in Z-up physical millimeters (`Z = 0` = build plate bottom, `X/Y` = frame `innerWidthMm × innerHeightMm`). Three.js rotates the preview group `-90°` around X solely for viewport rendering—exports have zero axis-flip errors.
2. **Watertight Manifold Bottom Cap:** Terrain solids seal `Z = 0` with a perimeter-to-center fan sharing exact boundary vertices with the four side walls (zero T-junctions).
3. **16-Bit CNC Heightmap:** Pure TypeScript PNG encoder writes bit depth `16`, color type `0` (grayscale), IEEE CRC32, and Adler-32 zlib blocks to eliminate 8-bit CNC relief stair-stepping.
4. **Frame Fitment Tolerance:** Wood frame cut list specifies `rabbetClearanceMm = 0.5` so printed/carved inserts seat cleanly inside the mitered wooden frame.

---

## 4. External Dependencies
- **Leaflet + OpenStreetMap Tiles:** 2D map viewport.
- **Nominatim:** Place/address geocoding search.
- **AWS Terrarium DEM Tiles:** Terrain elevation data.
- **OSM Overpass API + OSM API 0.6 `/map` Fallback (`overpass.ts`):** City & regional vector geometry (buildings, roads, water polygons, linear waterways, greenery). Supports lightweight regional overlays (`<= 25 km`, major roads/water/greenery, no fake procedural city blocks) and full city detail (`<= 4.5 km` Overpass + tiled OSM API 0.6 `/map` fallback across exact selected bounds). Greenery covers `park`, `garden`, `pitch`, `nature_reserve`, `wood`, `scrub`, `grassland`, `grass`, `forest`, `meadow`, `recreation_ground`, `village_green`, `orchard`, `allotments`, and `vineyard`.
- **Unified Map Mesh Builder (`meshBuilder.ts`):** `buildUnifiedMapMeshes` combines DEM elevation (`sampleZ`) with OSM layers, vertex-painted natural colors (`SIG-004`), flat-town relief damping, sloped road/water ribbons, hillside-anchored building foundations, and optional watertight water through-hole cutouts down to `Z = 0` (`SIG-005`).
- **Three.js:** Real-time 3D framed preview with Natural Painted / Single Material toggle and glossy blue backing sheet (`Z = 0.08 mm`) visible through water cutout holes.
