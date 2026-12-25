---
id: SIG-019
title: Large public parking lots with lanes are not shown on the city map
type: problem
status: enriched
domain: map-studio
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-019: Large public parking lots with lanes are not shown on the city map

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Large public parking lots with lanes (not just single parking spots) on OpenStreetMap should be shown on the city map — currently they are missing.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (expects recognizable large public parking areas to appear accurately in town/city center maps).
- **Why does it matter:** Major parking lots are visually prominent open urban areas in town centers; leaving them out makes city models look empty or inaccurate around landmarks.
- **Evidence / Examples:**
  - App feedback (2026-12-24 / clarified 2026-12-25): *"Public Parking lot (not just one spot, but big parking space) not shown #1118581618,but#887007103 mapid"* → *"same, that was big parking lot with lanes, i looked on example in center of zlatibor near sports pitch and near amusement park"*.
  - `fe/src/services/overpass.ts` currently does not query `amenity=parking` areas (and will need size/lane filtering during Explore so single parking spots are excluded).

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
