---
change: CHG-005
active_iteration: 3
tasks:
  - id: TASK-033
    title: Author Modeled Ontology YAML schemas (domains, actors, repos, entities, contracts, actions)
    iteration: 1
    repo: Repo:specs
    state: done
    branch: dev
  - id: TASK-034
    title: Build zero-dependency Ontology Compiler, Validator, Health & Impact CLI
    iteration: 1
    repo: Repo:specs
    state: done
    branch: dev
  - id: TASK-035
    title: Interactive Ontology Manager Graph Explorer UI
    iteration: 2
    repo: Repo:specs
    state: done
    branch: dev
  - id: TASK-036
    title: Local stdio MCP server for Antigravity cross-repo ontology queries
    iteration: 3
    repo: Repo:specs
    state: done
    branch: dev
---

# CHG-005 — Govern & Task Execution (`tasks.md`)

## Iteration 1 Tasks

### `TASK-033` — Author Modeled Ontology YAML schemas (`Repo:specs`)
- **State:** `done`
- **Target Components:** `ontology/domains.yaml`, `ontology/actors-and-repos.yaml`, `ontology/entities.yaml`, `ontology/contracts.yaml`, `ontology/actions.md`
- **Acceptance Criteria (ACs):**
  - [x] `AC-1`: All 5 domains, 4 actors, 5 repos, core entities, 9 contracts, and 7 business actions modeled with typed IDs and status (`live` vs `planned`).
  - [x] `AC-2`: Producer/consumer repository lineage explicitly modeled on every Contract.

### `TASK-034` — Build zero-dependency Ontology Compiler, Validator, Health & Impact CLI (`Repo:specs`)
- **State:** `done`
- **Target Components:** `tools/ontology/lib/yaml.mjs`, `tools/ontology/compiler.mjs`, `tools/ontology/cli.mjs`, `package.json`
- **Acceptance Criteria (ACs):**
  - [x] `AC-1`: Zero external npm dependencies (runs cleanly on Node.js >= 20).
  - [x] `AC-2`: Automatically extracts `UserJourney` (`UJ-*`), `Requirement` (`REQ-*`, `NFR-*`), `TestCase` (`TC-*`, `E2E-*`), `ADR` (`ADR-*`), `Signal` (`SIG-*` as `learned` tier), `Evolve` (`EVO-*` as `learned` tier), and `Change`/`Task` (`CHG-*`, `EPIC-*`, `TASK-*` as `delta` tier) from Markdown files.
  - [x] `AC-3`: `ontology:validate` fails non-zero on dangling edges or duplicate node IDs and passes cleanly on `specs`.
  - [x] `AC-4`: `ontology:health` computes Requirement test coverage, Journey E2E coverage, Contract lineage completeness, and Learned Signal hotspots.
  - [x] `AC-5`: `cli.mjs impact <NodeID>` prints upstream & downstream blast radius across repos, entities, contracts, journeys, and tests.

---

## Iteration 2 Tasks

### `TASK-035` — Interactive Ontology Manager Graph Explorer UI (`Repo:specs`)
- **State:** `done`
- **Target Components:** `tools/ontology/server.mjs`, `tools/ontology/ui/index.html`, `tools/ontology/ui/styles.css`, `tools/ontology/ui/app.js`, `tools/ontology/cli.mjs`, `package.json`
- **Acceptance Criteria (ACs):**
  - [x] `AC-1`: `npm run ontology:ui` starts a zero-dependency local Control Plane server (`http://127.0.0.1:4173`) exposing `/api/graph`, `/api/impact?node=...`, and `/api/rebuild`.
  - [x] `AC-2`: Interactive Graph Explorer supports pan/zoom, search, preset views (*Architecture Core*, *Learned & Active Changes*, *Test Coverage*, *All Nodes*), tier/type filters, and draggable nodes.
  - [x] `AC-3`: Clicking any node highlights its 1-Hop direct edges and 2-Hop operational blast radius, with an inspector panel showing metadata, relationships, and impacted repos/journeys/entities.
  - [x] `AC-4`: Health & Governance tab displays Modeled/Learned/Delta counts, Requirement & Journey E2E coverage meters, Automated Insights, and unverified Requirement list.
  - [x] `AC-5`: Node Inventory tab lets users filter and inspect all 143+ nodes and jump straight into Graph/Blast-Radius view.

## Iteration 3 Tasks

### `TASK-036` — Local stdio MCP server for Antigravity cross-repo ontology queries (`Repo:specs`)
- **State:** `done`
- **Target Components:** `tools/ontology/mcp-server.mjs`, `package.json`, `~/.gemini/config/mcp_config.json`
- **Acceptance Criteria (ACs):**
  - [x] `AC-1`: Zero-dependency stdio JSON-RPC 2.0 MCP server (`node tools/ontology/mcp-server.mjs` / `npm run ontology:mcp`) passes `initialize`, `tools/list`, and `tools/call`.
  - [x] `AC-2`: Exposes `ontology_get_context`, `ontology_impact_analysis`, `ontology_health`, `ontology_search`, and `ontology_log_learned_signal`.
  - [x] `AC-3`: `ontology_log_learned_signal` writes a sequential `SIG-NNN-*.md` (`status: captured`, `learned` tier) into `01-signal/` and recompiles cleanly.
  - [x] `AC-4`: Registered as `zhmy-ontology` in global `~/.gemini/config/mcp_config.json` alongside `playwright`.
