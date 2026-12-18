---
id: CHG-005
title: Spec Ontology Manager & Semantic Graph Control Plane
status: archived
signals:
  - SIG-001
domains:
  - Domain:map-studio
  - Domain:web-shop
  - Domain:admin-auth
  - Domain:order-management
  - Domain:job-prep-and-fabrication
repos:
  - Repo:specs
actors:
  - Actor:admin
  - Actor:operator
journeys:
  - UJ-001
  - UJ-002
impacts_nodes:
  - Repo:specs
living_docs:
  - README.md
  - system/07-adr/ADR-001-separate-repos-and-living-specs.md
owner: "@zhy1co"
date: 2026-12-18
---

# CHG-005: Spec Ontology Manager & Semantic Graph Control Plane (`explore.md`)

## 1. Goal & Motivation
Build a Git-native **Ontology Manager** (inspired by Databricks Unity Ontology Manager) inside `zhmy-workshop/specs` so all Modeled Knowledge (`ontology/`, `system/`, `domains/`), Learned Knowledge (`01-signal/`, `04-evolve/`), and Active Deltas (`changes/`, `02-explore/`) compile into a validated semantic property graph (`ontology-graph.json`) with automated health metrics, requirement/journey coverage insights, and blast-radius impact analysis.

## 2. Rolling-Wave Iterations (Demo / Review Checkpoints)

| Iteration | Demo / Review Goal | Status | Depends On |
|---|---|---|---|
| **Iteration 1** | **Graph Compiler, CI Governance Validator, Health Report & Impact CLI** (`npm run ontology:build`, `validate`, `health`, `impact`) | `done` | — |
| **Iteration 2** | **Visual Ontology Manager UI** (Interactive browser graph explorer, blast-radius highlighter, Modeled vs. Learned view, Health & Inventory dashboard) | `done` | Iteration 1 demo OK |
| **Iteration 3** | **`zhmy-ontology` MCP Server** wired into Antigravity `mcp_config.json` so coding agents across `fe`, `be`, and `job-prep-service` query context & log `learned` signals | `done` | Iteration 2 demo OK |

## 3. Iteration 1 Demo Script
1. Run `npm run ontology:build` in `specs` → generates `ontology/dist/ontology-graph.json` and `ontology/dist/ONTOLOGY-REPORT.md`.
2. Run `npm run ontology:validate` → verifies 0 broken edges, 0 duplicate node IDs, and 100% domain/contract ownership.
3. Run `npm run ontology:health` → displays Modeled vs. Learned counts, Requirement test coverage %, User Journey E2E coverage %, and unpromoted Signal hotspots.
4. Run `node tools/ontology/cli.mjs impact Contract:JobSheetJSON` → prints the exact multi-repo blast radius (`Repo:fe`, `Repo:be`, `Repo:job-prep-service`, `Entity:JobSpec`, `Action:ExportFabricationPackage`, `Action:PlaceCustomerOrder`, `UJ-002`, `UJ-003`).
