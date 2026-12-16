# Domain Contracts — Framed 3D & CNC Map Studio (`map-studio`)

> **Status:** **Stable (v1)** — Baseline captured from `fe/src/engine/`
> **Last Updated:** 2026-12-16

---

## 1. Workshop Job Sheet JSON Contract (`specExporter.ts`)

This JSON payload is exported directly by `fe` today and will serve as the canonical **input job spec** passed from `be` → Object Storage → `job-prep-service`.

```json
{
  "workshop": "žmi_radionica (zhmy_workshop)",
  "generatedAt": "2026-12-16T12:00:00.000Z",
  "productType": "framed-3d-map",
  "mode": "terrain | city",
  "plaque": {
    "title": "Planina Tara",
    "subtitle": "43.91° N · 19.44° E"
  },
  "geography": {
    "bounds": { "north": 43.95, "south": 43.87, "east": 19.49, "west": 19.40 },
    "center": { "lat": 43.91, "lng": 19.445 },
    "realWorldSizeKm": { "width": 7.214, "height": 8.895 },
    "approximateScale": "1:40,078"
  },
  "woodFrameCutListMm": {
    "species": "Natural Oak",
    "speciesSr": "Prirodni Hrast",
    "outerWidthMm": 220,
    "outerHeightMm": 220,
    "innerInsertWidthMm": 180,
    "innerInsertHeightMm": 180,
    "rabbetClearanceMm": 0.5,
    "moldingWidthMm": 20,
    "frameDepthMm": 26
  },
  "fabricationInsertMm": {
    "material": "Matte Ivory (3D PLA)",
    "process": "3d-print | cnc",
    "insertWidthMm": 180,
    "insertHeightMm": 180,
    "baseThicknessMm": 3,
    "maxReliefHeightMm": 12,
    "totalMaxThicknessMm": 15,
    "exaggeration": 1.6,
    "smoothingPasses": 1,
    "meshResolution": 140,
    "svgContourLayers": 10,
    "buildingScale": 1.0
  },
  "pricing": {
    "estimatedPriceRsd": 4900,
    "estimatedPriceEur": 42
  }
}
```

---

## 2. Binary & Vector Fabrication Output Specifications

| Format | Specification | Consumers |
|---|---|---|
| **Binary `.STL`** | Standard 80-byte header + 4-byte uint32 triangle count `N` + `N × 50` bytes. Total size strictly `84 + N * 50` bytes. Units = millimeters, Z-up, manifold closed solid. | Bambu Studio, PrusaSlicer, Cura, Vectric Aspire, Fusion 360 |
| **16-bit `.PNG` Heightmap** | Valid PNG signature, `IHDR` with `bitDepth = 16`, `colorType = 0` (grayscale), normalized 0–65535 elevation levels. | Vectric Aspire, VCarve, Fusion 360, CNC relief CAM |
| **Layered `.SVG`** | Explicit physical millimeter `width="<innerWidthMm>mm"` and `height="<innerHeightMm>mm"` with matching `viewBox`. Terrain: marching-squares contour layers. City: separated `<g>` layers (`water`, `parks`, `roads`, `buildings`). | LightBurn, Vectric, 2.5D CNC / Laser |
