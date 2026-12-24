---
id: SIG-009
title: Simplify storefront UI for shoppers and gate extended customization for committed shoppers
type: idea
status: enriched
reported_by: "@zhy1co"
date: 2026-12-24
area: ux-storefront
domain: web-shop
actor: buyer
---

# SIG-009: Simplify storefront UI for shoppers and gate extended customization for committed shoppers

## What did we observe? (Problem or Idea)
Right now, the public storefront exposes every technical slider, layer toggle, water cutout switch, and 3D-print/CNC fabrication control on the very first screen. That overwhelms casual gift shoppers who just want to pick a place, pick a nice frame/wood, see a preview, and order.

**Proposed direction:**
1. **Registered-user customization gate (`ADR-003` / `EPIC-006`):** **Guests** see the simplified storefront and static curated gallery showcases; **interactive map customization and 3D model try-out require a registered user account** (while progressive Simple → Extended disclosure still applies for registered shoppers).
2. **Default Simple Mode (for casual registered shoppers):**
   - Clean, guided flow: **1. Pick a place** → **2. Pick frame size & wood finish** → **3. Add title / dedication** → **See preview & price → Order**.
   - Hide maker/technical parameters (`baseThicknessMm`, `maxReliefHeightMm`, `smoothing`, `resolution`, `contourLayers`, `buildingScale`, `waterCutout`, raw wireframe) from the initial view.
2. **Extended Customization Mode (for committed shoppers):**
   - Progressive disclosure unlocked via an explicit *"Customize details"* / *"Advanced options"* step (or once a shopper actively commits to configuring their map/cart), revealing layer toggles, POI icon markers (`SIG-007`), color style, relief height, and water-cutout options.
3. **Never expose fabrication-only tools** (`.STL` / `16-bit .PNG` / `.SVG` / job-sheet `.JSON` downloads) to shoppers — keep those strictly in the Admin UI (`SIG-006`, `SIG-008`).

## Who is affected?
- **Casual buyers / gift shoppers** (faster, friendlier, less intimidating purchase flow on mobile and desktop)
- **Committed / detail-oriented shoppers** (still get full creative customization when they ask for it)
- **Workshop owner** (higher conversion, fewer confused support messages, cleaner separation from maker controls)

## Why does it matter?
Simplifying the default UI dramatically improves mobile usability and conversion while still letting invested buyers fine-tune their custom piece.

## Evidence / Examples
- On mobile screenshots, the configurator currently mixes buyer choices (frame size, wood, engraving) with workshop CAM controls (`0.12–0.16 mm` layers, `6 mm` ball-nose notes, mesh resolution, SVG contour count).
- Pairs naturally with `SIG-006` (hide STL/exporters) and `SIG-008` (move maker controls to Admin UI).

## Next Step
- [ ] Review in `02-explore/` (define exact boundary between Simple Buyer UI vs. Extended Committed-Shopper Customization vs. Admin-Only Maker Controls)
