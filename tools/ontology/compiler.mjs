import fs from 'node:fs';
import path from 'node:path';
import { parseYaml, extractFrontmatter } from './lib/yaml.mjs';

const AREA_TO_DOMAIN = {
  '3d-maps': 'Domain:map-studio',
  'map-studio': 'Domain:map-studio',
  'web-shop': 'Domain:web-shop',
  'admin-auth': 'Domain:admin-auth',
  'order-management': 'Domain:order-management',
  'job-prep-and-fabrication': 'Domain:job-prep-and-fabrication',
};

function normalizeDomainRef(raw) {
  if (!raw) return null;
  if (raw.startsWith('Domain:')) return raw;
  return AREA_TO_DOMAIN[raw] || `Domain:${raw}`;
}

function normalizeRepoRef(raw) {
  if (!raw) return null;
  return raw.startsWith('Repo:') ? raw : `Repo:${raw}`;
}

function normalizeActorRef(raw) {
  if (!raw) return null;
  const lower = raw.toLowerCase();
  if (raw.startsWith('Actor:')) return raw;
  if (lower.includes('remote') || lower.includes('worker')) return 'Actor:remote-worker';
  if (lower.includes('admin')) return 'Actor:admin';
  if (lower.includes('operator')) return 'Actor:operator';
  if (lower.includes('buyer')) return 'Actor:buyer';
  return `Actor:${lower}`;
}

function expandReqRefs(cellText) {
  const results = [];
  // Expand range notation like `REQ-FAB-001`..`004`
  const rangeRegex = /`(REQ-[A-Z]+-)(\d+)`\s*\.\.\s*`(\d+)`/g;
  let match;
  while ((match = rangeRegex.exec(cellText)) !== null) {
    const prefix = match[1];
    const start = Number(match[2]);
    const end = Number(match[3]);
    const width = match[2].length;
    for (let n = start; n <= end; n++) {
      results.push(`${prefix}${String(n).padStart(width, '0')}`);
    }
  }
  const singleRegex = /\b(REQ-[A-Z]+-\d+|NFR-\d+)\b/g;
  while ((match = singleRegex.exec(cellText)) !== null) {
    if (!results.includes(match[1])) results.push(match[1]);
  }
  return results;
}

function parseMarkdownTableRows(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const rows = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) continue;
    const cells = trimmed
      .slice(1, -1)
      .split('|')
      .map((c) => c.trim());
    if (cells.every((c) => /^[-:]+$/.test(c))) continue;
    rows.push(cells);
  }
  return rows;
}

function walkMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full));
    } else if (
      entry.isFile() &&
      entry.name.endsWith('.md') &&
      !entry.name.startsWith('_TEMPLATE') &&
      entry.name !== 'SKILL.md' &&
      entry.name !== 'README.md'
    ) {
      results.push(full);
    }
  }
  return results;
}

export function compileOntology(specsRoot) {
  const nodes = [];
  const nodeIndex = new Map();
  const edges = [];
  const validationErrors = [];
  const warnings = [];

  function addNode(node) {
    if (!node.id) {
      validationErrors.push(`Node missing id: ${JSON.stringify(node)}`);
      return;
    }
    if (nodeIndex.has(node.id)) {
      validationErrors.push(`Duplicate node ID '${node.id}' (${node.source || 'unknown'} vs ${nodeIndex.get(node.id).source || 'unknown'})`);
      return;
    }
    nodeIndex.set(node.id, node);
    nodes.push(node);
  }

  function addEdge(from, type, to, source) {
    if (!from || !to) return;
    edges.push({ from, type, to, source });
  }

  function relPath(absPath) {
    return path.relative(specsRoot, absPath).replace(/\\/g, '/');
  }

  // 1. Load Modeled Ontology YAML files
  const ontologyDir = path.join(specsRoot, 'ontology');
  const domainsFile = path.join(ontologyDir, 'domains.yaml');
  const actorsReposFile = path.join(ontologyDir, 'actors-and-repos.yaml');
  const entitiesFile = path.join(ontologyDir, 'entities.yaml');
  const contractsFile = path.join(ontologyDir, 'contracts.yaml');
  const actionsFile = path.join(ontologyDir, 'actions.yaml');

  const domainsData = parseYaml(fs.readFileSync(domainsFile, 'utf8'));
  for (const d of domainsData.domains || []) {
    addNode({
      id: d.id,
      type: 'Domain',
      knowledge_tier: 'modeled',
      name: d.name,
      slug: d.slug,
      status: d.status,
      certification: d.certification,
      owner: d.owner,
      description: d.description,
      docs: d.docs,
      source: 'ontology/domains.yaml',
    });
  }

  const actorsReposData = parseYaml(fs.readFileSync(actorsReposFile, 'utf8'));
  for (const a of actorsReposData.actors || []) {
    addNode({
      id: a.id,
      type: 'Actor',
      knowledge_tier: 'modeled',
      name: a.name,
      slug: a.slug,
      kind: a.kind,
      status: 'live',
      certification: 'certified',
      description: a.description,
      source: 'ontology/actors-and-repos.yaml',
    });
  }
  for (const r of actorsReposData.repositories || []) {
    addNode({
      id: r.id,
      type: 'Repository',
      knowledge_tier: 'modeled',
      name: r.slug,
      github: r.github,
      status: r.status,
      stack: r.stack,
      description: r.role,
      source: 'ontology/actors-and-repos.yaml',
    });
    for (const domId of r.implements_domains || []) {
      addEdge(r.id, 'IMPLEMENTS_DOMAIN', domId, 'ontology/actors-and-repos.yaml');
    }
  }

  const entitiesData = parseYaml(fs.readFileSync(entitiesFile, 'utf8'));
  for (const e of entitiesData.entities || []) {
    addNode({
      id: e.id,
      type: 'Entity',
      knowledge_tier: 'modeled',
      name: e.name,
      domain: e.domain,
      status: e.status,
      certification: e.certification,
      code_ref: e.code_ref || null,
      invariants: e.invariants || [],
      description: e.description,
      source: 'ontology/entities.yaml',
    });
    if (!e.domain) validationErrors.push(`Entity '${e.id}' is missing required 'domain'`);
    addEdge(e.id, 'OWNED_BY_DOMAIN', e.domain, 'ontology/entities.yaml');
    for (const rel of e.relates_to || []) {
      addEdge(e.id, rel.type || 'RELATES_TO', rel.target, 'ontology/entities.yaml');
    }
  }

  const contractsData = parseYaml(fs.readFileSync(contractsFile, 'utf8'));
  for (const c of contractsData.contracts || []) {
    addNode({
      id: c.id,
      type: 'Contract',
      knowledge_tier: 'modeled',
      name: c.name,
      kind: c.kind,
      domain: c.domain,
      status: c.status,
      certification: c.certification,
      doc: c.doc,
      producers: c.producers || [],
      consumers: c.consumers || [],
      source: 'ontology/contracts.yaml',
    });
    if (!c.domain) validationErrors.push(`Contract '${c.id}' is missing required 'domain'`);
    if (!c.producers?.length) validationErrors.push(`Contract '${c.id}' has 0 producer repositories`);
    if (!c.consumers?.length) validationErrors.push(`Contract '${c.id}' has 0 consumer repositories`);
    addEdge(c.id, 'OWNED_BY_DOMAIN', c.domain, 'ontology/contracts.yaml');
    if (c.governs_entity) addEdge(c.id, 'GOVERNS_ENTITY', c.governs_entity, 'ontology/contracts.yaml');
    for (const p of c.producers || []) addEdge(p, 'PRODUCES_CONTRACT', c.id, 'ontology/contracts.yaml');
    for (const con of c.consumers || []) addEdge(con, 'CONSUMES_CONTRACT', c.id, 'ontology/contracts.yaml');
  }

  const actionsData = parseYaml(fs.readFileSync(actionsFile, 'utf8'));
  for (const act of actionsData.actions || []) {
    addNode({
      id: act.id,
      type: 'Action',
      knowledge_tier: 'modeled',
      name: act.name,
      domain: act.domain,
      status: act.status,
      actor: act.actor,
      journey: act.journey,
      source: 'ontology/actions.yaml',
    });
    addEdge(act.id, 'OWNED_BY_DOMAIN', act.domain, 'ontology/actions.yaml');
    if (act.actor) addEdge(act.actor, 'EXECUTES_ACTION', act.id, 'ontology/actions.yaml');
    if (act.journey) addEdge(`Journey:${act.journey}`, 'INCLUDES_ACTION', act.id, 'ontology/actions.yaml');
    for (const repo of act.implemented_in || []) addEdge(repo, 'IMPLEMENTS_ACTION', act.id, 'ontology/actions.yaml');
    for (const ent of act.reads || []) addEdge(act.id, 'READS_ENTITY', ent, 'ontology/actions.yaml');
    for (const ent of act.mutates || []) addEdge(act.id, 'MUTATES_ENTITY', ent, 'ontology/actions.yaml');
    for (const con of act.produces_contracts || []) addEdge(act.id, 'USES_CONTRACT', con, 'ontology/actions.yaml');
  }

  // 2. Extract System NFRs, E2E Tests, User Journeys, and ADRs
  const sysReqsPath = path.join(specsRoot, 'system', '04-requirements.md');
  if (fs.existsSync(sysReqsPath)) {
    for (const cells of parseMarkdownTableRows(fs.readFileSync(sysReqsPath, 'utf8'))) {
      const m = cells[0]?.match(/`(NFR-\d+)`/);
      if (m) {
        addNode({
          id: `Req:${m[1]}`,
          code: m[1],
          type: 'Requirement',
          subtype: 'NFR',
          knowledge_tier: 'modeled',
          category: cells[1]?.replace(/\*\*/g, '') || '',
          name: cells[2] || m[1],
          status: cells[3]?.toLowerCase().includes('live') ? 'live' : 'planned',
          source: 'system/04-requirements.md',
        });
      }
    }
  }

  const sysTestPath = path.join(specsRoot, 'system', '05-test-plan.md');
  if (fs.existsSync(sysTestPath)) {
    for (const cells of parseMarkdownTableRows(fs.readFileSync(sysTestPath, 'utf8'))) {
      const m = cells[0]?.match(/`(E2E-\d+)`/);
      if (m) {
        addNode({
          id: `Test:${m[1]}`,
          code: m[1],
          type: 'TestCase',
          subtype: 'E2E',
          knowledge_tier: 'modeled',
          name: cells[1] || m[1],
          expected: cells[2] || '',
          status: cells[3]?.toLowerCase().includes('live') ? 'live' : 'planned',
          source: 'system/05-test-plan.md',
        });
      }
    }
  }

  const adrDir = path.join(specsRoot, 'system', '07-adr');
  for (const file of walkMarkdownFiles(adrDir)) {
    const content = fs.readFileSync(file, 'utf8');
    const titleMatch = content.match(/^#\s+(ADR-\d+):\s*(.+)$/m);
    if (titleMatch) {
      addNode({
        id: `ADR:${titleMatch[1]}`,
        code: titleMatch[1],
        type: 'ADR',
        knowledge_tier: 'modeled',
        name: titleMatch[2].trim(),
        status: 'accepted',
        source: relPath(file),
      });
    }
  }

  // 3. Extract Domain Requirements & Test Cases
  const domainsMarkdownDir = path.join(specsRoot, 'domains');
  if (fs.existsSync(domainsMarkdownDir)) {
    for (const entry of fs.readdirSync(domainsMarkdownDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('_')) continue;
      const domainId = `Domain:${entry.name}`;
      const reqFile = path.join(domainsMarkdownDir, entry.name, 'requirements.md');
      if (fs.existsSync(reqFile)) {
        for (const cells of parseMarkdownTableRows(fs.readFileSync(reqFile, 'utf8'))) {
          const m = cells[0]?.match(/`(REQ-[A-Z]+-\d+)`/);
          if (m) {
            const reqId = `Req:${m[1]}`;
            addNode({
              id: reqId,
              code: m[1],
              type: 'Requirement',
              subtype: 'Functional',
              knowledge_tier: 'modeled',
              domain: domainId,
              priority: cells[1] || 'Must',
              name: cells[2] || m[1],
              status: cells[3]?.toLowerCase().includes('live') ? 'live' : 'planned',
              source: relPath(reqFile),
            });
            addEdge(reqId, 'OWNED_BY_DOMAIN', domainId, relPath(reqFile));
          }
        }
      }

      const tcFile = path.join(domainsMarkdownDir, entry.name, 'test-cases.md');
      if (fs.existsSync(tcFile)) {
        for (const cells of parseMarkdownTableRows(fs.readFileSync(tcFile, 'utf8'))) {
          const m = cells[0]?.match(/`(TC-[A-Z]+-\d+)`/);
          if (m) {
            const tcId = `Test:${m[1]}`;
            const linkedReqs = expandReqRefs(cells[1] || '');
            addNode({
              id: tcId,
              code: m[1],
              type: 'TestCase',
              subtype: cells[5] || 'Domain',
              knowledge_tier: 'modeled',
              domain: domainId,
              name: `${cells[3] || ''} -> ${cells[4] || ''}`.trim(),
              verifies_reqs: linkedReqs,
              source: relPath(tcFile),
            });
            addEdge(tcId, 'OWNED_BY_DOMAIN', domainId, relPath(tcFile));
            for (const reqCode of linkedReqs) {
              addEdge(tcId, 'VERIFIES_REQUIREMENT', `Req:${reqCode}`, relPath(tcFile));
            }
          }
        }
      }
    }
  }

  // 4. Extract User Journeys (after E2E & Domain TestCases exist so edges wire cleanly)
  const journeysPath = path.join(specsRoot, 'system', '08-user-journeys.md');
  if (fs.existsSync(journeysPath)) {
    for (const cells of parseMarkdownTableRows(fs.readFileSync(journeysPath, 'utf8'))) {
      const m = cells[0]?.match(/`(UJ-\d+)`/);
      if (m) {
        const jCode = m[1];
        const jId = `Journey:${jCode}`;
        const slug = (cells[1] || '').replace(/`/g, '').trim();
        const actorId = normalizeActorRef(cells[2] || 'buyer');
        const domMatches = [...(cells[3] || '').matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]);
        const testMatches = [];
        // Expand ranges like TC-MAP-001..004 or TC-AUTH-001..004
        const tcRangeRegex = /`(TC-[A-Z]+-)(\d+)\.\.(\d+)`/g;
        let rm;
        while ((rm = tcRangeRegex.exec(cells[5] || '')) !== null) {
          const pfx = rm[1];
          const s = Number(rm[2]);
          const e = Number(rm[3]);
          const w = rm[2].length;
          for (let n = s; n <= e; n++) testMatches.push(`${pfx}${String(n).padStart(w, '0')}`);
        }
        for (const tm of (cells[5] || '').matchAll(/\b(E2E-\d+|TC-[A-Z]+-\d+)\b/g)) {
          if (!testMatches.includes(tm[1])) testMatches.push(tm[1]);
        }

        addNode({
          id: jId,
          code: jCode,
          slug,
          type: 'UserJourney',
          knowledge_tier: 'modeled',
          name: `${jCode} (${slug})`,
          actor: actorId,
          status: cells[4]?.toLowerCase().includes('live') ? 'live' : 'planned',
          verified_by: testMatches,
          source: 'system/08-user-journeys.md',
        });
        addEdge(actorId, 'PERFORMS_JOURNEY', jId, 'system/08-user-journeys.md');
        for (const dSlug of domMatches) {
          addEdge(jId, 'TOUCHES_DOMAIN', `Domain:${dSlug}`, 'system/08-user-journeys.md');
        }
        for (const tCode of testMatches) {
          addEdge(`Test:${tCode}`, 'VERIFIES_JOURNEY', jId, 'system/08-user-journeys.md');
        }
      }
    }
  }

  // 5. Extract Learned Knowledge: Signals (work/signals/) & Evolve (work/evolve/)
  for (const file of walkMarkdownFiles(path.join(specsRoot, 'work', 'signals'))) {
    const { frontmatter } = extractFrontmatter(fs.readFileSync(file, 'utf8'));
    if (!frontmatter?.id) continue;
    const sigId = `Signal:${frontmatter.id}`;
    const domRef = normalizeDomainRef(frontmatter.domain || frontmatter.area);
    addNode({
      id: sigId,
      code: frontmatter.id,
      type: 'Signal',
      knowledge_tier: 'learned',
      name: frontmatter.title || frontmatter.id,
      signal_type: frontmatter.type || 'idea',
      status: frontmatter.status || 'captured',
      domain: domRef,
      reported_by: frontmatter.reported_by || null,
      source: relPath(file),
    });
    if (domRef) addEdge(sigId, 'OBSERVED_IN_DOMAIN', domRef, relPath(file));
  }

  for (const file of walkMarkdownFiles(path.join(specsRoot, 'work', 'evolve'))) {
    const { frontmatter } = extractFrontmatter(fs.readFileSync(file, 'utf8'));
    if (!frontmatter?.id) continue;
    const evoId = `Evolve:${frontmatter.id}`;
    addNode({
      id: evoId,
      code: frontmatter.id,
      type: 'Evolve',
      knowledge_tier: 'learned',
      name: frontmatter.title || frontmatter.id,
      status: frontmatter.status || 'observing',
      epic: frontmatter.epic || null,
      source: relPath(file),
    });
  }

  // 6. Extract Active Deltas: work/explore/active/ & work/govern/active/
  const activeExploreDir = path.join(specsRoot, 'work', 'explore', 'active');
  for (const file of walkMarkdownFiles(activeExploreDir)) {
    const { frontmatter } = extractFrontmatter(fs.readFileSync(file, 'utf8'));
    if (!frontmatter?.id) continue;
    const kind = String(frontmatter.id).startsWith('CHG-')
      ? 'Change'
      : String(frontmatter.id).startsWith('STORY-')
        ? 'Story'
        : 'Epic';
    const nodeId = `${kind}:${frontmatter.id}`;
    addNode({
      id: nodeId,
      code: frontmatter.id,
      type: kind,
      knowledge_tier: 'delta',
      name: frontmatter.title || frontmatter.id,
      status: frontmatter.status || 'draft',
      source: relPath(file),
    });
    for (const sig of frontmatter.source_signals || frontmatter.signals || []) {
      addEdge(nodeId, 'MOTIVATED_BY_SIGNAL', `Signal:${sig}`, relPath(file));
    }
    for (const dom of frontmatter.domains || (frontmatter.domain ? [frontmatter.domain] : [])) {
      addEdge(nodeId, 'IMPACTS_DOMAIN', normalizeDomainRef(dom), relPath(file));
    }
    for (const repo of frontmatter.target_repos || frontmatter.repos || []) {
      const repoRef = normalizeRepoRef(repo);
      if (nodeIndex.has(repoRef)) addEdge(nodeId, 'TARGETS_REPO', repoRef, relPath(file));
    }
    for (const j of frontmatter.journeys || []) {
      addEdge(nodeId, 'IMPACTS_JOURNEY', j.startsWith('Journey:') ? j : `Journey:${j}`, relPath(file));
    }
    for (const n of frontmatter.impacts_nodes || []) {
      addEdge(nodeId, 'IMPACTS_NODE', n, relPath(file));
    }
  }

  const activeGovernDir = path.join(specsRoot, 'work', 'govern', 'active');
  for (const file of walkMarkdownFiles(activeGovernDir)) {
    const { frontmatter } = extractFrontmatter(fs.readFileSync(file, 'utf8'));
    if (!frontmatter) continue;
    // Support bundled tasks[] in tasks.md or standalone TASK-*.md files
    if (Array.isArray(frontmatter.tasks)) {
      const parentId = frontmatter.change
        ? `Change:${frontmatter.change}`
        : frontmatter.story
          ? `Story:${frontmatter.story}`
          : null;
      for (const t of frontmatter.tasks) {
        const taskId = `Task:${t.id}`;
        addNode({
          id: taskId,
          code: t.id,
          type: 'Task',
          knowledge_tier: 'delta',
          name: t.title,
          state: t.state,
          iteration: t.iteration,
          repo: normalizeRepoRef(t.repo),
          source: relPath(file),
        });
        if (parentId && nodeIndex.has(parentId)) addEdge(parentId, 'CONTAINS_TASK', taskId, relPath(file));
        if (t.repo) addEdge(taskId, 'EXECUTED_IN_REPO', normalizeRepoRef(t.repo), relPath(file));
      }
    } else if (String(frontmatter.id || '').startsWith('TASK-')) {
      const taskId = `Task:${frontmatter.id}`;
      addNode({
        id: taskId,
        code: frontmatter.id,
        type: 'Task',
        knowledge_tier: 'delta',
        name: frontmatter.title || frontmatter.id,
        state: frontmatter.status || 'pending-planning',
        repo: normalizeRepoRef(frontmatter.repo),
        source: relPath(file),
      });
      if (frontmatter.repo) addEdge(taskId, 'EXECUTED_IN_REPO', normalizeRepoRef(frontmatter.repo), relPath(file));
    }
  }

  // 7. Validate Edge Integrity
  for (const edge of edges) {
    if (!nodeIndex.has(edge.from)) {
      validationErrors.push(`Dangling edge source '${edge.from}' --[${edge.type}]--> '${edge.to}' (in ${edge.source})`);
    }
    if (!nodeIndex.has(edge.to)) {
      validationErrors.push(`Dangling edge target '${edge.from}' --[${edge.type}]--> '${edge.to}' (in ${edge.source})`);
    }
  }

  // 8. Compute Databricks-Style Health Metrics & Automated Insights
  const functionalReqs = nodes.filter((n) => n.type === 'Requirement' && n.subtype === 'Functional');
  const verifiedReqIds = new Set(
    edges.filter((e) => e.type === 'VERIFIES_REQUIREMENT').map((e) => e.to)
  );
  const unverifiedReqs = functionalReqs.filter((r) => !verifiedReqIds.has(r.id));
  const liveReqs = functionalReqs.filter((r) => r.status === 'live');
  const liveVerifiedCount = liveReqs.filter((r) => verifiedReqIds.has(r.id)).length;

  const journeys = nodes.filter((n) => n.type === 'UserJourney');
  const verifiedJourneyIds = new Set(
    edges.filter((e) => e.type === 'VERIFIES_JOURNEY').map((e) => e.to)
  );
  const uncoveredJourneys = journeys.filter((j) => !verifiedJourneyIds.has(j.id));

  const contracts = nodes.filter((n) => n.type === 'Contract');
  const completeContracts = contracts.filter((c) => c.producers.length > 0 && c.consumers.length > 0);

  const openSignals = nodes.filter(
    (n) => n.type === 'Signal' && ['new', 'captured', 'enriched'].includes(n.status)
  );
  const signalHotspots = {};
  for (const sig of openSignals) {
    const d = sig.domain || 'unassigned';
    signalHotspots[d] = signalHotspots[d] || [];
    signalHotspots[d].push(`${sig.code}: ${sig.name}`);
  }

  const countsByTier = { modeled: 0, learned: 0, delta: 0 };
  const countsByType = {};
  for (const n of nodes) {
    countsByTier[n.knowledge_tier] = (countsByTier[n.knowledge_tier] || 0) + 1;
    countsByType[n.type] = (countsByType[n.type] || 0) + 1;
  }

  const insights = [];
  if (unverifiedReqs.length > 0) {
    insights.push({
      severity: 'info',
      category: 'requirement-coverage',
      message: `${unverifiedReqs.length} of ${functionalReqs.length} functional requirements do not yet have a dedicated TC-* test case: ${unverifiedReqs.map((r) => r.code).join(', ')}`,
    });
  }
  for (const [dom, sigs] of Object.entries(signalHotspots)) {
    insights.push({
      severity: 'actionable',
      category: 'learned-knowledge-hotspot',
      message: `${dom} has ${sigs.length} unpromoted Learned Signal(s) awaiting Explore promotion (${sigs.join(' | ')})`,
    });
  }

  const health = {
    valid: validationErrors.length === 0,
    error_count: validationErrors.length,
    warning_count: warnings.length,
    total_nodes: nodes.length,
    total_edges: edges.length,
    counts_by_tier: countsByTier,
    counts_by_type: countsByType,
    metrics: {
      functional_req_coverage_pct: functionalReqs.length
        ? Math.round(((functionalReqs.length - unverifiedReqs.length) / functionalReqs.length) * 100)
        : 100,
      live_req_coverage_pct: liveReqs.length
        ? Math.round((liveVerifiedCount / liveReqs.length) * 100)
        : 100,
      journey_e2e_coverage_pct: journeys.length
        ? Math.round(((journeys.length - uncoveredJourneys.length) / journeys.length) * 100)
        : 100,
      contract_lineage_pct: contracts.length
        ? Math.round((completeContracts.length / contracts.length) * 100)
        : 100,
      open_learned_signals: openSignals.length,
    },
    unverified_requirements: unverifiedReqs.map((r) => ({ id: r.id, code: r.code, status: r.status, domain: r.domain })),
    uncovered_journeys: uncoveredJourneys.map((j) => ({ id: j.id, code: j.code })),
    signal_hotspots: signalHotspots,
    insights,
  };

  return {
    schema_version: '1.0.0',
    ontology_name: 'zhmy-workshop-unity-spec-ontology',
    generated_at: new Date().toISOString(),
    health,
    validation_errors: validationErrors,
    nodes,
    edges,
  };
}

export function analyzeImpact(graph, query) {
  const qLower = query.toLowerCase();
  const target =
    graph.nodes.find((n) => n.id.toLowerCase() === qLower) ||
    graph.nodes.find((n) => (n.code || '').toLowerCase() === qLower) ||
    graph.nodes.find((n) => (n.slug || '').toLowerCase() === qLower) ||
    graph.nodes.find((n) => n.id.toLowerCase().endsWith(`:${qLower}`)) ||
    graph.nodes.find((n) => (n.name || '').toLowerCase().includes(qLower));

  if (!target) return null;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const directLinks = [];
  const hop1Ids = new Set();

  for (const e of graph.edges) {
    if (e.from === target.id) {
      hop1Ids.add(e.to);
      directLinks.push({ direction: 'OUT', relation: e.type, neighbor: nodeMap.get(e.to) });
    } else if (e.to === target.id) {
      hop1Ids.add(e.from);
      directLinks.push({ direction: 'IN', relation: e.type, neighbor: nodeMap.get(e.from) });
    }
  }

  // 2-hop transitive neighbors across semantic edges (skipping Domain/Repository/Actor hub fan-out)
  const HUB_TYPES = new Set(['Domain', 'Repository', 'Actor']);
  const HUB_EDGES = new Set(['OWNED_BY_DOMAIN', 'IMPLEMENTS_DOMAIN', 'TOUCHES_DOMAIN']);
  const hop2Nodes = new Map();
  for (const h1 of hop1Ids) {
    const h1Node = nodeMap.get(h1);
    if (!h1Node || HUB_TYPES.has(h1Node.type)) continue;
    for (const e of graph.edges) {
      if (HUB_EDGES.has(e.type)) continue;
      const otherId = e.from === h1 ? e.to : e.to === h1 ? e.from : null;
      if (otherId && otherId !== target.id && !hop1Ids.has(otherId)) {
        const other = nodeMap.get(otherId);
        if (other && !hop2Nodes.has(otherId)) {
          hop2Nodes.set(otherId, { via: h1Node.id, relation: e.type, node: other });
        }
      }
    }
  }

  const allImpacted = [
    ...directLinks.map((d) => d.neighbor).filter(Boolean),
    ...[...hop2Nodes.values()].map((x) => x.node),
  ];

  const byCategory = {};
  for (const n of allImpacted) {
    byCategory[n.type] = byCategory[n.type] || [];
    if (!byCategory[n.type].some((existing) => existing.id === n.id)) {
      byCategory[n.type].push({ id: n.id, name: n.name, status: n.status || n.state || 'active' });
    }
  }

  return {
    target,
    direct_links: directLinks,
    transitive_hop2: [...hop2Nodes.values()],
    impacted_by_type: byCategory,
  };
}

export function renderMarkdownReport(graph) {
  const { health } = graph;
  const lines = [
    '# Spec Ontology Manager — Control Plane Report',
    '',
    `> **Ontology:** \`${graph.ontology_name}\` · **Status:** ${health.valid ? 'VALID (0 errors)' : `INVALID (${health.error_count} errors)`}`,
    `> **Graph Size:** **${health.total_nodes}** Nodes · **${health.total_edges}** Typed Edges`,
    '',
    '## 1. Knowledge Tiers (Databricks Modeled vs. Learned)',
    '',
    '| Knowledge Tier | Node Count | Meaning |',
    '|---|---|---|',
    `| **Modeled (\`certified\` / \`planned\`)** | **${health.counts_by_tier.modeled || 0}** | Governed Domains, Actors, Repos, Entities, Actions, Contracts, Journeys, Reqs, Tests, ADRs |`,
    `| **Learned (\`candidate\` / \`observed\`)** | **${health.counts_by_tier.learned || 0}** | Real-world Signals (\`SIG-*\`) & Production/Workshop Evolve logs (\`EVO-*\`) |`,
    `| **Active Deltas (\`in-flight\`)** | **${health.counts_by_tier.delta || 0}** | Active Change packages (\`CHG-*\`), Epics (\`EPIC-*\`), and Govern Tasks (\`TASK-*\`) |`,
    '',
    '## 2. Governance & Coverage Health Metrics',
    '',
    '| Metric | Score | Target |',
    '|---|---|---|',
    `| **Live Functional Requirement Test Coverage** | **${health.metrics.live_req_coverage_pct}%** | 100% |`,
    `| **Total Functional Requirement Test Coverage** | **${health.metrics.functional_req_coverage_pct}%** | 100% as planned domains go live |`,
    `| **User Journey E2E Coverage (\`UJ-*\` -> \`E2E-*/TC-*\`)** | **${health.metrics.journey_e2e_coverage_pct}%** | 100% |`,
    `| **Contract Producer/Consumer Lineage** | **${health.metrics.contract_lineage_pct}%** | 100% |`,
    `| **Open Learned Signals Pending Explore** | **${health.metrics.open_learned_signals}** | Triage regularly |`,
    '',
    '## 3. Automated Ontology Insights',
    '',
  ];

  if (health.insights.length === 0) {
    lines.push('- No open insights — 100% coverage and zero unpromoted signal hotspots.');
  } else {
    for (const ins of health.insights) {
      lines.push(`- **[${ins.severity.toUpperCase()} · \`${ins.category}\`]** ${ins.message}`);
    }
  }

  lines.push(
    '',
    '## 4. Node Inventory by Type',
    '',
    '| Node Type | Count |',
    '|---|---|'
  );
  for (const [type, count] of Object.entries(health.counts_by_type).sort((a, b) => b[1] - a[1])) {
    lines.push(`| \`${type}\` | ${count} |`);
  }

  lines.push(
    '',
    '## 5. Core Domain-to-Repository Semantic Map',
    '',
    '```mermaid',
    'flowchart LR'
  );
  for (const n of graph.nodes.filter((x) => x.type === 'Repository' && x.id !== 'Repo:specs' && x.id !== 'Repo:deploy')) {
    const cleanId = n.id.replace(/[^a-zA-Z0-9]/g, '_');
    lines.push(`    ${cleanId}["${n.id} (${n.status})"]`);
  }
  for (const n of graph.nodes.filter((x) => x.type === 'Domain')) {
    const cleanId = n.id.replace(/[^a-zA-Z0-9]/g, '_');
    lines.push(`    ${cleanId}(["${n.name} (${n.status})"])`);
  }
  for (const e of graph.edges.filter((x) => x.type === 'IMPLEMENTS_DOMAIN')) {
    lines.push(`    ${e.from.replace(/[^a-zA-Z0-9]/g, '_')} --> ${e.to.replace(/[^a-zA-Z0-9]/g, '_')}`);
  }
  lines.push('```', '');

  return lines.join('\n');
}
