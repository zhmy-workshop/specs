# Domain Test Cases — Framed 3D & CNC Map Studio (`map-studio`)

> **Status:** Active (v1)
> **Last Updated:** 2026-12-16

| Test ID | Linked Req | Given / Precondition | When / Action | Then / Expected Result | Type |
|---|---|---|---|---|---|
| `TC-MAP-001` | `REQ-MAP-006` | Terrain model generated for any frame size | Export Binary `.STL` | File length equals `84 + triangleCount * 50` bytes; mesh is manifold Z-up in exact mm (`innerWidthMm × innerHeightMm`) | Unit / Automated |
| `TC-MAP-002` | `REQ-MAP-007` | Terrain grid loaded | Export 16-bit `.PNG` heightmap | Valid PNG signature; `IHDR` reports `bitDepth = 16` and `colorType = 0` | Unit / Automated |
| `TC-MAP-003` | `REQ-MAP-008` | Terrain or City data loaded (`30×30` frame) | Export Layered `.SVG` | Root `<svg>` has `width="270mm"` and `height="270mm"` with valid grouped layers | Unit / Automated |
| `TC-MAP-004` | `REQ-MAP-009` | Any valid frame/wood/material selection | Export Job Sheet `.JSON` | Valid JSON containing `woodFrameCutListMm`, `rabbetClearanceMm: 0.5`, `fabricationInsertMm`, and matching `pricing` | Unit / Automated |
| `TC-MAP-005` | `REQ-MAP-003`, `REQ-MAP-004` | Network blocked or API rate-limited | Load Terrain or City map | Falls back deterministically to procedural geometry with visible fallback indicator; all 4 exports still succeed | Integration |
| `TC-MAP-006` | `REQ-MAP-006` | Tara Mountain `20×20` STL sliced in Bambu Studio / PrusaSlicer | Physical PLA test print & frame assembly | Zero slicer repair warnings; insert fits inside oak frame with `+0.5 mm` clearance | Physical QA |
| `TC-MAP-007` | `REQ-MAP-007` | Beech CNC 16-bit PNG imported into CAM | Physical CNC relief carve | Smooth terrain slopes without 8-bit stair-stepping | Physical QA |
| `TC-MAP-008` | `REQ-MAP-004` | All 3 Overpass mirrors fail or return non-JSON errors | Load City map (e.g. Beograd — Kalemegdan) | `fetchCityData` automatically falls back to `api.openstreetmap.org/api/0.6/map` and renders real OSM buildings/roads (`source: 'osm-overpass'`) without procedural fallback | Integration |
| `TC-MAP-009` | `REQ-MAP-002`, `REQ-MAP-004` | City mode active on `460 × 360 mm` frame (or switching from Terrain mode zoomed out to Tara) | Try zooming out past ~4 km and generate city model (Overpass or OSM API 0.6 fallback) | Leaflet enforces dynamic `minZoom` keeping both width and height `<= ~4 km` (auto-zooming from Terrain); generated 3D city model projects against `qBounds` and fills the wooden frame edge-to-edge with no empty center-patch margins | Integration / Browser |
| `TC-MAP-010` | `REQ-MAP-013`, `REQ-MAP-014` | Unified layer toggles active with `Natural Colors` ON | Load **Tara** (elevation + water + greenery + roads) and **Bela Crkva** (with 3D buildings enabled) | Elevation gradient, natural green parks/orchards/forests/pitches, vivid blue water, and grey roads/buildings render smoothly with zero console errors; buildings sit firmly anchored on terrain slopes | Integration / Browser |
| `TC-MAP-011` | `REQ-MAP-015` | Bela Crkva loaded with `Water` + `Water Cutout` enabled | Preview 3D model and export `.STL` / 16-bit `.PNG` / `.SVG` / `.JSON` | Water polygons and linear rivers cut completely through `baseGeometry` to `Z = 0` with outward vertical manifold walls; glossy blue backing plane shows through holes in 3D; PNG zeroes cutout pixels; SVG emits `<g id="water-cutout">` | Integration / Browser |
