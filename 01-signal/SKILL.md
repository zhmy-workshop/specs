---
name: stage-01-signal
description: Capture, enrich, and promote raw ideas, buyer needs, bugs, and workshop fabrication issues into work/signals/.
---

# Stage 01 — Signal Skill

## Purpose
Capture raw ideas, customer requests, production bugs, and learned agent/workshop discoveries without slowing anyone down.

## Working Folder
- **Active signals:** `work/signals/active/SIG-NNN-short-slug.md` (`captured`, `enriched`)
- **Completed / Parked signals:** `work/signals/done/SIG-NNN-short-slug.md` (`explored`, `parked`)
- **Template:** [`_TEMPLATE.md`](./_TEMPLATE.md)

## Lifecycle
`captured` → `enriched` → `explored` *(or `parked`)*

## Procedure
1. **Capture:** Copy `_TEMPLATE.md` to `work/signals/active/SIG-NNN-short-slug.md` (or call `ontology_log_learned_signal` via `zhmy-ontology` MCP) with `status: captured`.
2. **Enrich:** Fill in `domain`, `actor`, **Why does it matter**, and **Evidence / Examples**; set `status: enriched`.
3. **Promote:** When ready for scoping in Stage 02 (`02-explore/`), set `status: explored`, link `promoted_to`, and move the file to `work/signals/done/`.
