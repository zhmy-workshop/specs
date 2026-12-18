#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { compileOntology, analyzeImpact } from './compiler.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const specsRoot = path.resolve(__dirname, '..', '..');

const SERVER_INFO = {
  name: 'zhmy-ontology',
  version: '0.1.0',
};

const TOOLS = [
  {
    name: 'ontology_health',
    description:
      'Validate the žmi_radionica Spec Ontology and return Modeled/Learned/Delta counts, Requirement & Journey E2E coverage metrics, Automated Insights, and open Learned Signal hotspots.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'ontology_search',
    description:
      'Search nodes across the žmi_radionica Spec Ontology (Domains, Repositories, Actors, Entities, Contracts, Actions, UserJourneys, Requirements, TestCases, Signals, Changes, Tasks).',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Substring or ID/code to match (e.g. "JobSheet", "UJ-006", "Order")' },
        type: { type: 'string', description: 'Optional node type filter (Domain, Entity, Contract, UserJourney, Signal, etc.)' },
        tier: { type: 'string', enum: ['modeled', 'learned', 'delta'], description: 'Optional knowledge tier filter' },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
  {
    name: 'ontology_get_context',
    description:
      'Retrieve certified Modeled Knowledge context for a Domain, Entity, Contract, Action, Repository, or UserJourney—including linked docs, invariants, and direct graph relationships.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Node ID, slug, or code (e.g. "Domain:map-studio", "map-studio", "Contract:JobSheetJSON", "UJ-006")' },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
  {
    name: 'ontology_impact_analysis',
    description:
      'Compute 1-hop direct relationships and 2-hop operational blast radius for an ontology node across repositories, entities, contracts, actions, user journeys, and tests.',
    inputSchema: {
      type: 'object',
      properties: {
        node: { type: 'string', description: 'Node ID, code, or slug (e.g. "Contract:JobSheetJSON", "Entity:Order", "UJ-003")' },
      },
      required: ['node'],
      additionalProperties: false,
    },
  },
  {
    name: 'ontology_log_learned_signal',
    description:
      'Record newly discovered Learned Knowledge (bug, edge case, API drift, or feature idea) as a new SIG-NNN file in specs/01-signal/ with status=captured and recompile the ontology.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Short descriptive title for the signal' },
        type: { type: 'string', enum: ['idea', 'problem', 'customer-request', 'workshop-issue'] },
        domain: {
          type: 'string',
          enum: ['map-studio', 'web-shop', 'admin-auth', 'order-management', 'job-prep-and-fabrication'],
        },
        actor: { type: 'string', enum: ['buyer', 'admin', 'operator', 'remote-worker'] },
        observation: { type: 'string', description: 'Detailed description of what was observed' },
        evidence: { type: 'string', description: 'Optional code reference, error log, or print measurement' },
        reported_by: { type: 'string', description: 'Reporter handle or agent name (defaults to @agent)' },
      },
      required: ['title', 'type', 'domain', 'actor', 'observation'],
      additionalProperties: false,
    },
  },
];

function findNode(graph, query) {
  const qLower = String(query || '').trim().toLowerCase();
  return (
    graph.nodes.find((n) => n.id.toLowerCase() === qLower) ||
    graph.nodes.find((n) => (n.code || '').toLowerCase() === qLower) ||
    graph.nodes.find((n) => (n.slug || '').toLowerCase() === qLower) ||
    graph.nodes.find((n) => n.id.toLowerCase().endsWith(`:${qLower}`)) ||
    graph.nodes.find((n) => (n.name || '').toLowerCase().includes(qLower))
  );
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'learned-signal';
}

function nextSignalNumber(signalsRoot) {
  if (!fs.existsSync(signalsRoot)) return 1;
  let maxNum = 0;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(path.join(dir, entry.name));
      else {
        const m = entry.name.match(/^SIG-(\d+)/i);
        if (m) maxNum = Math.max(maxNum, Number(m[1]));
      }
    }
  };
  walk(signalsRoot);
  return maxNum + 1;
}

function handleToolCall(name, args = {}) {
  const graph = compileOntology(specsRoot);

  if (name === 'ontology_health') {
    return {
      content: [{ type: 'text', text: JSON.stringify(graph.health, null, 2) }],
    };
  }

  if (name === 'ontology_search') {
    const q = String(args.query || '').trim().toLowerCase();
    const matches = graph.nodes
      .filter((n) => {
        if (args.type && n.type !== args.type) return false;
        if (args.tier && n.knowledge_tier !== args.tier) return false;
        return `${n.id} ${n.name} ${n.code || ''} ${n.description || ''}`.toLowerCase().includes(q);
      })
      .slice(0, 25)
      .map((n) => ({
        id: n.id,
        type: n.type,
        tier: n.knowledge_tier,
        name: n.name,
        status: n.status || n.state || 'active',
        source: n.source,
      }));
    return {
      content: [{ type: 'text', text: JSON.stringify({ count: matches.length, matches }, null, 2) }],
    };
  }

  if (name === 'ontology_get_context') {
    const target = findNode(graph, args.query);
    if (!target) {
      return {
        isError: true,
        content: [{ type: 'text', text: `No ontology node matched '${args.query}'.` }],
      };
    }
    const impact = analyzeImpact(graph, target.id);
    const context = {
      node: target,
      direct_relationships: impact.direct_links.map((d) => ({
        direction: d.direction,
        relation: d.relation,
        id: d.neighbor?.id,
        type: d.neighbor?.type,
        name: d.neighbor?.name,
        status: d.neighbor?.status || d.neighbor?.state,
      })),
    };
    if (target.docs) {
      context.linked_spec_files = Object.fromEntries(
        Object.entries(target.docs).map(([k, rel]) => [k, path.join(specsRoot, rel)])
      );
    } else if (target.doc || target.source) {
      context.spec_file = path.join(specsRoot, target.doc || target.source);
    }
    return {
      content: [{ type: 'text', text: JSON.stringify(context, null, 2) }],
    };
  }

  if (name === 'ontology_impact_analysis') {
    const impact = analyzeImpact(graph, args.node);
    if (!impact) {
      return {
        isError: true,
        content: [{ type: 'text', text: `No ontology node matched '${args.node}'.` }],
      };
    }
    const summary = {
      target: {
        id: impact.target.id,
        name: impact.target.name,
        type: impact.target.type,
        tier: impact.target.knowledge_tier,
        status: impact.target.status || impact.target.state,
        source: impact.target.source,
      },
      direct_links: impact.direct_links.map((d) => ({
        direction: d.direction,
        relation: d.relation,
        neighbor_id: d.neighbor?.id,
        neighbor_name: d.neighbor?.name,
      })),
      impacted_by_type: impact.impacted_by_type,
    };
    return {
      content: [{ type: 'text', text: JSON.stringify(summary, null, 2) }],
    };
  }

  if (name === 'ontology_log_learned_signal') {
    const signalsRoot = path.join(specsRoot, 'work', 'signals');
    const activeSignalDir = path.join(signalsRoot, 'active');
    fs.mkdirSync(activeSignalDir, { recursive: true });
    const num = nextSignalNumber(signalsRoot);
    const sigCode = `SIG-${String(num).padStart(3, '0')}`;
    const filename = `${sigCode}-${slugify(args.title)}.md`;
    const filePath = path.join(activeSignalDir, filename);
    const today = new Date().toISOString().slice(0, 10);
    const reporter = args.reported_by || '@agent';

    const content = `---
id: ${sigCode}
title: ${args.title}
type: ${args.type}
status: captured
domain: ${args.domain}
actor: ${args.actor}
reported_by: "${reporter}"
date: ${today}
promoted_to: []
---

# ${sigCode}: ${args.title}

## 1. Captured Observation (Problem or Idea)
${args.observation}

## 2. Enriched Context
- **Who is affected (\`actor\`):** ${args.actor}
- **Domain:** ${args.domain}
- **Evidence / Examples:** ${args.evidence || 'Logged via zhmy-ontology MCP learned-knowledge loop.'}

## 3. Next Step
- [ ] Review in Ontology Manager UI and promote to \`changes/active/\` or \`02-explore/\`
`;
    fs.writeFileSync(filePath, content, 'utf8');
    const updatedGraph = compileOntology(specsRoot);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              created_signal: sigCode,
              node_id: `Signal:${sigCode}`,
              file_path: filePath,
              ontology_valid: updatedGraph.health.valid,
              open_learned_signals: updatedGraph.health.metrics.open_learned_signals,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  return {
    isError: true,
    content: [{ type: 'text', text: `Unknown tool '${name}'.` }],
  };
}

function sendResponse(id, result) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id, result })}\n`);
}

function sendError(id, code, message) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } })}\n`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch (err) {
    console.error(`Invalid JSON-RPC input: ${err.message}`);
    return;
  }

  const { id, method, params } = req;

  // Notifications have no id
  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === 'initialize') {
      sendResponse(id, {
        protocolVersion: params?.protocolVersion || '2024-11-05',
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
      });
    } else if (method === 'ping') {
      sendResponse(id, {});
    } else if (method === 'tools/list') {
      sendResponse(id, { tools: TOOLS });
    } else if (method === 'tools/call') {
      const result = handleToolCall(params?.name, params?.arguments || {});
      sendResponse(id, result);
    } else {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    console.error(`MCP handler error on ${method}:`, err);
    sendError(id, -32603, err.message || 'Internal error');
  }
});

console.error('zhmy-ontology MCP server listening on stdio');
