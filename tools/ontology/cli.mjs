#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileOntology, analyzeImpact, renderMarkdownReport } from './compiler.mjs';
import { startOntologyServer } from './server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const specsRoot = path.resolve(__dirname, '..', '..');

const [, , cmd = 'health', ...args] = process.argv;
const graph = compileOntology(specsRoot);

function printValidation() {
  if (graph.validation_errors.length > 0) {
    console.error(`Ontology validation FAILED with ${graph.validation_errors.length} error(s):`);
    for (const err of graph.validation_errors) {
      console.error(`  [ERROR] ${err}`);
    }
    return false;
  }
  console.log(`Ontology validation PASSED: ${graph.health.total_nodes} nodes, ${graph.health.total_edges} typed edges, 0 broken references.`);
  return true;
}

function printHealth() {
  const { health } = graph;
  console.log('=== zhmy-workshop Spec Ontology Manager (Control Plane) ===');
  console.log(`Status:   ${health.valid ? 'VALID' : 'INVALID'} (${health.total_nodes} nodes, ${health.total_edges} edges)`);
  console.log(`Tiers:    Modeled=${health.counts_by_tier.modeled || 0} | Learned=${health.counts_by_tier.learned || 0} | Active Deltas=${health.counts_by_tier.delta || 0}`);
  console.log('Metrics:');
  console.log(`  - Live Requirement Test Coverage:   ${health.metrics.live_req_coverage_pct}%`);
  console.log(`  - Total Requirement Test Coverage:  ${health.metrics.functional_req_coverage_pct}%`);
  console.log(`  - User Journey E2E Coverage:        ${health.metrics.journey_e2e_coverage_pct}%`);
  console.log(`  - Contract Producer/Consumer Links: ${health.metrics.contract_lineage_pct}%`);
  console.log(`  - Open Learned Signals:             ${health.metrics.open_learned_signals}`);
  if (health.insights.length > 0) {
    console.log('\nAutomated Insights:');
    for (const ins of health.insights) {
      console.log(`  * [${ins.severity.toUpperCase()}] (${ins.category}) ${ins.message}`);
    }
  }
}

if (cmd === 'validate') {
  const ok = printValidation();
  process.exit(ok ? 0 : 1);
} else if (cmd === 'health') {
  if (!printValidation()) process.exit(1);
  console.log('');
  printHealth();
} else if (cmd === 'build') {
  if (!printValidation()) process.exit(1);
  const distDir = path.join(specsRoot, 'ontology', 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const jsonOut = path.join(distDir, 'ontology-graph.json');
  const mdOut = path.join(distDir, 'ONTOLOGY-REPORT.md');
  fs.writeFileSync(jsonOut, JSON.stringify(graph, null, 2), 'utf8');
  fs.writeFileSync(mdOut, renderMarkdownReport(graph), 'utf8');
  console.log(`Wrote ${path.relative(specsRoot, jsonOut)} and ${path.relative(specsRoot, mdOut)}`);
  console.log('');
  printHealth();
} else if (cmd === 'print-artifacts') {
  if (!graph.health.valid) {
    printValidation();
    process.exit(1);
  }
  console.log(JSON.stringify({ graph, report: renderMarkdownReport(graph) }));
} else if (cmd === 'impact') {
  const targetQuery = args[0];
  if (!targetQuery) {
    console.error('Usage: node tools/ontology/cli.mjs impact <NodeID-or-slug>');
    process.exit(1);
  }
  const result = analyzeImpact(graph, targetQuery);
  if (!result) {
    console.error(`No ontology node matched '${targetQuery}'.`);
    process.exit(1);
  }
  console.log(`=== Blast Radius / Impact Analysis for ${result.target.id} (${result.target.name}) ===`);
  console.log(`Tier: ${result.target.knowledge_tier} | Type: ${result.target.type} | Status: ${result.target.status || 'active'} | Source: ${result.target.source}`);
  console.log('\nDirect Relationships (1-Hop):');
  for (const link of result.direct_links) {
    const arrow = link.direction === 'OUT' ? `--[${link.relation}]-->` : `<--[${link.relation}]--`;
    console.log(`  ${arrow} ${link.neighbor?.id} (${link.neighbor?.name})`);
  }
  console.log('\nImpacted System Footprint (1-Hop + 2-Hop Operational Blast Radius):');
  for (const [type, items] of Object.entries(result.impacted_by_type)) {
    console.log(`  [${type}] (${items.length}): ${items.map((i) => i.id).join(', ')}`);
  }
} else if (cmd === 'ui') {
  const portIdx = args.indexOf('--port');
  const port = portIdx !== -1 && args[portIdx + 1] ? Number(args[portIdx + 1]) : 4173;
  startOntologyServer(specsRoot, { port });
} else {
  console.error(`Unknown command '${cmd}'. Use: validate | health | build | impact <node> | ui [--port 4173]`);
  process.exit(1);
}
