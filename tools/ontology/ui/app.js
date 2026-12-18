const TYPE_COLORS = {
  Domain: '#3b82f6',
  Repository: '#10b981',
  Actor: '#06b6d4',
  Entity: '#8b5cf6',
  Contract: '#f59e0b',
  Action: '#6366f1',
  UserJourney: '#14b8a6',
  Requirement: '#64748b',
  TestCase: '#22c55e',
  ADR: '#94a3b8',
  Signal: '#ec4899',
  Evolve: '#f472b6',
  Change: '#fb923c',
  Epic: '#fbbf24',
  Task: '#eab308',
};

const PRESETS = {
  core: new Set(['Domain', 'Repository', 'Actor', 'Entity', 'Contract', 'Action', 'UserJourney']),
  learned: new Set(['Domain', 'Repository', 'Signal', 'Evolve', 'Change', 'Epic', 'Task']),
  qa: new Set(['Domain', 'UserJourney', 'Requirement', 'TestCase']),
  all: new Set(Object.keys(TYPE_COLORS)),
};

const state = {
  graph: null,
  activePreset: 'core',
  enabledTiers: new Set(['modeled', 'learned', 'delta']),
  enabledTypes: new Set(PRESETS.core),
  domainFilter: 'all',
  selectedNodeId: null,
  selectedImpact: null,
  isolateBlast: false,
  positions: new Map(),
  transform: { x: 0, y: 0, scale: 1 },
  draggingNode: null,
  panning: null,
};

const svg = document.getElementById('graph-svg');
const viewport = document.getElementById('viewport');
const edgesLayer = document.getElementById('edges-layer');
const edgeLabelsLayer = document.getElementById('edge-labels-layer');
const nodesLayer = document.getElementById('nodes-layer');
const inspectorEl = document.getElementById('inspector');

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function shortLabel(node) {
  if (node.code) return node.code;
  const idx = node.id.indexOf(':');
  return idx !== -1 ? node.id.slice(idx + 1) : node.id;
}

function nodeRadius(type) {
  if (type === 'Domain') return 26;
  if (type === 'Repository' || type === 'UserJourney') return 20;
  if (type === 'Contract' || type === 'Entity' || type === 'Actor') return 17;
  return 14;
}

function computeVisibleSubgraph() {
  const { graph, enabledTiers, enabledTypes, domainFilter, isolateBlast, selectedImpact, selectedNodeId } = state;
  if (!graph) return { nodes: [], edges: [] };

  let blastSet = null;
  if (isolateBlast && selectedNodeId && selectedImpact) {
    blastSet = new Set([selectedNodeId]);
    for (const d of selectedImpact.direct_links) if (d.neighbor) blastSet.add(d.neighbor.id);
    for (const h2 of selectedImpact.transitive_hop2) if (h2.node) blastSet.add(h2.node.id);
  }

  // Precompute nodes attached to domainFilter via edges
  let domainNodeSet = null;
  if (domainFilter !== 'all') {
    domainNodeSet = new Set([domainFilter]);
    for (const e of graph.edges) {
      if (e.to === domainFilter) domainNodeSet.add(e.from);
      if (e.from === domainFilter) domainNodeSet.add(e.to);
    }
  }

  const visibleNodes = graph.nodes.filter((n) => {
    if (blastSet) return blastSet.has(n.id);
    if (!enabledTiers.has(n.knowledge_tier)) return false;
    if (!enabledTypes.has(n.type)) return false;
    if (domainNodeSet && n.domain !== domainFilter && !domainNodeSet.has(n.id)) return false;
    return true;
  });

  const visibleIds = new Set(visibleNodes.map((n) => n.id));
  const visibleEdges = graph.edges.filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to));
  return { nodes: visibleNodes, edges: visibleEdges };
}

function runForceLayout(nodes, edges) {
  const rect = svg.getBoundingClientRect();
  const cx = (rect.width || 900) / 2;
  const cy = (rect.height || 620) / 2;

  // Deterministic initial seed grouped by type ring so layout settles quickly & cleanly
  const typeList = [...new Set(nodes.map((n) => n.type))];
  nodes.forEach((n, idx) => {
    if (!state.positions.has(n.id)) {
      const ringIdx = Math.max(0, typeList.indexOf(n.type));
      const radius = n.type === 'Domain' ? 140 : 210 + ringIdx * 55;
      const angle = (idx / Math.max(1, nodes.length)) * Math.PI * 2;
      state.positions.set(n.id, {
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
      });
    }
  });

  const posList = nodes.map((n) => ({ node: n, pos: state.positions.get(n.id) }));
  const iterations = nodes.length > 80 ? 110 : 170;

  for (let step = 0; step < iterations; step++) {
    // Repulsion
    for (let i = 0; i < posList.length; i++) {
      for (let j = i + 1; j < posList.length; j++) {
        const a = posList[i].pos;
        const b = posList[j].pos;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const distSq = dx * dx + dy * dy + 0.01;
        const dist = Math.sqrt(distSq);
        const repulse = 3200 / distSq;
        const fx = (dx / dist) * repulse;
        const fy = (dy / dist) * repulse;
        a.vx -= fx;
        a.vy -= fy;
        b.vx += fx;
        b.vy += fy;
      }
    }

    // Spring attraction along edges
    for (const e of edges) {
      const a = state.positions.get(e.from);
      const b = state.positions.get(e.to);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetLen = e.type === 'OWNED_BY_DOMAIN' ? 145 : 115;
      const force = (dist - targetLen) * 0.035;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      a.vx += fx;
      a.vy += fy;
      b.vx -= fx;
      b.vy -= fy;
    }

    // Mild gravity toward center
    for (const item of posList) {
      const p = item.pos;
      p.vx += (cx - p.x) * 0.008;
      p.vy += (cy - p.y) * 0.008;
      p.vx *= 0.82;
      p.vy *= 0.82;
      p.x += Math.max(-18, Math.min(18, p.vx));
      p.y += Math.max(-18, Math.min(18, p.vy));
    }
  }
}

function fitGraphToViewport(nodes) {
  if (!nodes.length) return;
  const rect = svg.getBoundingClientRect();
  const w = rect.width || 900;
  const h = rect.height || 620;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const n of nodes) {
    const p = state.positions.get(n.id);
    if (!p) continue;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const pad = 90;
  const gw = Math.max(120, maxX - minX + pad * 2);
  const gh = Math.max(120, maxY - minY + pad * 2);
  const scale = Math.min(1.4, Math.max(0.28, Math.min(w / gw, h / gh)));
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  state.transform = {
    scale,
    x: w / 2 - centerX * scale,
    y: h / 2 - centerY * scale,
  };
  applyTransform();
}

function applyTransform() {
  const { x, y, scale } = state.transform;
  viewport.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`);
}

function renderGraph({ relayout = false } = {}) {
  const { nodes, edges } = computeVisibleSubgraph();
  if (relayout || nodes.some((n) => !state.positions.has(n.id))) {
    runForceLayout(nodes, edges);
    if (relayout) fitGraphToViewport(nodes);
  }

  document.getElementById('visible-stats').textContent = `${nodes.length} nodes · ${edges.length} edges`;

  const selId = state.selectedNodeId;
  const blastIds = new Set();
  if (selId && state.selectedImpact) {
    blastIds.add(selId);
    for (const d of state.selectedImpact.direct_links) if (d.neighbor) blastIds.add(d.neighbor.id);
    for (const h2 of state.selectedImpact.transitive_hop2) if (h2.node) blastIds.add(h2.node.id);
  }

  const banner = document.getElementById('selection-banner');
  if (selId) {
    banner.textContent = `Blast Radius: ${selId} (${blastIds.size} nodes) × Clear`;
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }

  edgesLayer.innerHTML = '';
  edgeLabelsLayer.innerHTML = '';
  nodesLayer.innerHTML = '';

  const ns = 'http://www.w3.org/2000/svg';

  for (const e of edges) {
    const a = state.positions.get(e.from);
    const b = state.positions.get(e.to);
    if (!a || !b) continue;

    const isDirect = selId && (e.from === selId || e.to === selId);
    const isInBlast = selId && blastIds.has(e.from) && blastIds.has(e.to);

    // Shorten end point to stop cleanly at target circle edge
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const targetNode = state.graph.nodes.find((n) => n.id === e.to);
    const r = nodeRadius(targetNode?.type) + 4;
    const x2 = b.x - (dx / len) * r;
    const y2 = b.y - (dy / len) * r;

    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', a.x);
    line.setAttribute('y1', a.y);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute(
      'class',
      `edge-line ${isDirect ? 'highlighted' : selId && !isInBlast ? 'dimmed' : ''}`
    );
    line.setAttribute('marker-end', isDirect ? 'url(#arrow-highlight)' : 'url(#arrow-default)');
    edgesLayer.appendChild(line);

    if (isDirect) {
      const lbl = document.createElementNS(ns, 'text');
      lbl.setAttribute('x', (a.x + x2) / 2);
      lbl.setAttribute('y', (a.y + y2) / 2 - 4);
      lbl.setAttribute('class', 'edge-label');
      lbl.textContent = e.type;
      edgeLabelsLayer.appendChild(lbl);
    }
  }

  for (const n of nodes) {
    const p = state.positions.get(n.id);
    const r = nodeRadius(n.type);
    const color = TYPE_COLORS[n.type] || '#6b7280';
    const isSelected = n.id === selId;
    const isDimmed = selId && !blastIds.has(n.id);

    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`);
    g.setAttribute('class', `node-group ${isDimmed ? 'dimmed' : ''}`);
    g.dataset.nodeId = n.id;

    if (isSelected || (selId && blastIds.has(n.id))) {
      const halo = document.createElementNS(ns, 'circle');
      halo.setAttribute('r', r + (isSelected ? 6 : 4));
      halo.setAttribute('fill', 'none');
      halo.setAttribute('stroke', isSelected ? '#fbbf24' : 'rgba(251, 191, 36, 0.55)');
      halo.setAttribute('stroke-width', isSelected ? '2.5' : '1.5');
      g.appendChild(halo);
    }

    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('r', r);
    circle.setAttribute('fill', color);
    circle.setAttribute('fill-opacity', n.status === 'planned' ? '0.45' : '0.92');
    circle.setAttribute('stroke', n.knowledge_tier === 'delta' ? '#fbbf24' : '#0d1117');
    circle.setAttribute('stroke-width', n.knowledge_tier === 'delta' ? '2.2' : '1.8');
    if (n.knowledge_tier === 'learned') {
      circle.setAttribute('stroke', '#f9a8d4');
      circle.setAttribute('stroke-dasharray', '4 2');
    }
    g.appendChild(circle);

    const lbl = document.createElementNS(ns, 'text');
    lbl.setAttribute('y', r + 13);
    lbl.setAttribute('class', 'node-label');
    lbl.textContent = shortLabel(n);
    g.appendChild(lbl);

    const sub = document.createElementNS(ns, 'text');
    sub.setAttribute('y', r + 23);
    sub.setAttribute('class', 'node-sublabel');
    sub.textContent = n.type;
    g.appendChild(sub);

    g.addEventListener('mousedown', (ev) => {
      ev.stopPropagation();
      const svgPt = clientToGraphCoords(ev.clientX, ev.clientY);
      state.draggingNode = { id: n.id, startX: ev.clientX, startY: ev.clientY, offsetX: p.x - svgPt.x, offsetY: p.y - svgPt.y, moved: false };
    });

    nodesLayer.appendChild(g);
  }
}

function clientToGraphCoords(clientX, clientY) {
  const rect = svg.getBoundingClientRect();
  return {
    x: (clientX - rect.left - state.transform.x) / state.transform.scale,
    y: (clientY - rect.top - state.transform.y) / state.transform.scale,
  };
}

async function selectNode(nodeId, { switchToGraph = false } = {}) {
  if (switchToGraph) activateTab('graph');
  state.selectedNodeId = nodeId;
  if (!nodeId) {
    state.selectedImpact = null;
    renderInspectorEmpty();
    renderGraph();
    return;
  }

  // Ensure node's type & tier are visible unless isolating
  const targetNode = state.graph.nodes.find((n) => n.id === nodeId);
  if (targetNode) {
    state.enabledTiers.add(targetNode.knowledge_tier);
    state.enabledTypes.add(targetNode.type);
    syncFilterControls();
  }

  const res = await fetch(`/api/impact?node=${encodeURIComponent(nodeId)}`);
  if (res.ok) {
    state.selectedImpact = await res.json();
    renderInspector(state.selectedImpact);
  }
  renderGraph();
}

function renderInspectorEmpty() {
  inspectorEl.innerHTML = `
    <div class="inspector-empty">
      <h3>Node &amp; Blast Radius Inspector</h3>
      <p>Click any node in the graph to inspect its governed metadata, direct 1-hop relationships, and 2-hop operational blast radius across repositories.</p>
      <div class="quick-picks">
        <div class="section-title">Quick Inspect</div>
        <button class="quick-btn" data-node="Contract:JobSheetJSON" type="button">Contract:JobSheetJSON</button>
        <button class="quick-btn" data-node="Entity:Order" type="button">Entity:Order</button>
        <button class="quick-btn" data-node="Journey:UJ-006" type="button">Journey:UJ-006 (Remote Prep)</button>
        <button class="quick-btn" data-node="Signal:SIG-003" type="button">Signal:SIG-003 (Learned)</button>
        <button class="quick-btn" data-node="Change:CHG-005" type="button">Change:CHG-005 (Active)</button>
      </div>
    </div>
  `;
  inspectorEl.querySelectorAll('.quick-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectNode(btn.dataset.node));
  });
}

function renderInspector(impact) {
  const n = impact.target;
  const directHtml = impact.direct_links
    .map((d) => {
      if (!d.neighbor) return '';
      const dir = d.direction === 'OUT' ? `→ ${d.relation}` : `← ${d.relation}`;
      return `<button class="rel-btn" data-jump="${escapeHtml(d.neighbor.id)}" type="button">
        <span class="rel-edge">${escapeHtml(dir)}</span>
        <strong>${escapeHtml(d.neighbor.id)}</strong> · ${escapeHtml(d.neighbor.name)}
      </button>`;
    })
    .join('');

  const footprintHtml = Object.entries(impact.impacted_by_type)
    .map(([type, items]) => {
      const chips = items
        .map((i) => `<button class="type-chip active" data-jump="${escapeHtml(i.id)}" type="button"><span class="type-swatch" style="background:${TYPE_COLORS[type] || '#6b7280'}"></span>${escapeHtml(i.id)}</button>`)
        .join('');
      return `<div style="margin-bottom:10px;"><div class="section-title" style="margin-bottom:5px;">${escapeHtml(type)} (${items.length})</div><div class="type-chip-list">${chips}</div></div>`;
    })
    .join('');

  inspectorEl.innerHTML = `
    <div class="inspector-header">
      <div class="section-title">${escapeHtml(n.type)}</div>
      <h3>${escapeHtml(n.name)}</h3>
      <div class="inspector-badges">
        <span class="badge">${escapeHtml(n.id)}</span>
        <span class="badge">tier: ${escapeHtml(n.knowledge_tier)}</span>
        <span class="badge">status: ${escapeHtml(n.status || n.state || 'active')}</span>
      </div>
    </div>
    <div class="meta-box">
      ${n.description ? `<div class="meta-row">${escapeHtml(n.description)}</div>` : ''}
      ${n.source ? `<div class="meta-row"><span class="meta-label">Source:</span> <code>${escapeHtml(n.source)}</code></div>` : ''}
      ${n.code_ref ? `<div class="meta-row"><span class="meta-label">Code:</span> <code>${escapeHtml(n.code_ref)}</code></div>` : ''}
      ${n.github ? `<div class="meta-row"><span class="meta-label">GitHub:</span> ${escapeHtml(n.github)}</div>` : ''}
      ${n.stack ? `<div class="meta-row"><span class="meta-label">Stack:</span> ${escapeHtml(n.stack)}</div>` : ''}
      ${n.invariants?.length ? `<div class="meta-row"><span class="meta-label">Invariants:</span> ${escapeHtml(n.invariants.join('; '))}</div>` : ''}
    </div>

    <div class="section-title" style="margin-bottom:6px;">Direct 1-Hop Relationships (${impact.direct_links.length})</div>
    <div class="rel-list">${directHtml || '<span style="font-size:12px;color:#8b949e">None</span>'}</div>

    <div class="section-title" style="margin-bottom:8px;">Operational Blast Radius (1-Hop + 2-Hop)</div>
    ${footprintHtml || '<span style="font-size:12px;color:#8b949e">No downstream impact</span>'}
  `;

  inspectorEl.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => selectNode(btn.dataset.jump));
  });
}

function renderHealthTab() {
  const { health, nodes } = state.graph;
  const kpis = [
    { label: 'Modeled Knowledge', value: health.counts_by_tier.modeled || 0, sub: 'Domains, Entities, Contracts, Reqs, Tests' },
    { label: 'Learned Knowledge', value: health.counts_by_tier.learned || 0, sub: 'Signals (SIG-*) & Evolve (EVO-*)' },
    { label: 'Active Deltas', value: health.counts_by_tier.delta || 0, sub: 'Changes, Epics & Tasks' },
    { label: 'Journey E2E Coverage', value: `${health.metrics.journey_e2e_coverage_pct}%`, sub: 'UJ-* verified by E2E/TC-*' },
    { label: 'Contract Lineage', value: `${health.metrics.contract_lineage_pct}%`, sub: 'Producer + Consumer repos linked' },
    { label: 'Live Req Coverage', value: `${health.metrics.live_req_coverage_pct}%`, sub: `${health.metrics.functional_req_coverage_pct}% total functional reqs` },
  ];

  document.getElementById('health-kpis').innerHTML = kpis
    .map((k) => `<div class="kpi-card"><div class="kpi-label">${escapeHtml(k.label)}</div><div class="kpi-value">${escapeHtml(k.value)}</div><div class="kpi-sub">${escapeHtml(k.sub)}</div></div>`)
    .join('');

  document.getElementById('insights-list').innerHTML = health.insights
    .map((ins) => `<div class="insight-item ${ins.severity === 'actionable' ? 'actionable' : ''}"><strong>[${escapeHtml(ins.severity.toUpperCase())}] ${escapeHtml(ins.category)}</strong><br/>${escapeHtml(ins.message)}</div>`)
    .join('') || '<div class="insight-item">No open governance issues.</div>';

  const openSignals = nodes.filter((n) => n.type === 'Signal' && ['new', 'captured', 'enriched'].includes(n.status));
  document.getElementById('hotspots-list').innerHTML = openSignals
    .map((s) => `<div class="insight-item actionable" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <div><strong>${escapeHtml(s.code)}</strong> · ${escapeHtml(s.name)}<br/><span style="color:#8b949e">Domain: ${escapeHtml(s.domain || 'unassigned')} · Reporter: ${escapeHtml(s.reported_by || 'unknown')}</span></div>
      <button class="btn-link" data-inspect="${escapeHtml(s.id)}" type="button">Inspect</button>
    </div>`)
    .join('') || '<div class="insight-item">No open unpromoted signals.</div>';

  const unverifiedBody = document.querySelector('#unverified-table tbody');
  unverifiedBody.innerHTML = health.unverified_requirements
    .map((r) => `<tr>
      <td><code>${escapeHtml(r.code)}</code></td>
      <td>${escapeHtml(r.domain)}</td>
      <td>${escapeHtml(r.status)}</td>
      <td><button class="btn-link" data-inspect="${escapeHtml(r.id)}" type="button">View in Graph</button></td>
    </tr>`)
    .join('');

  document.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => selectNode(btn.dataset.inspect, { switchToGraph: true }));
  });
}

function renderInventoryTab() {
  const q = document.getElementById('inv-search').value.trim().toLowerCase();
  const tier = document.getElementById('inv-tier').value;
  const type = document.getElementById('inv-type').value;

  const filtered = state.graph.nodes.filter((n) => {
    if (tier !== 'all' && n.knowledge_tier !== tier) return false;
    if (type !== 'all' && n.type !== type) return false;
    if (q) {
      const hay = `${n.id} ${n.name} ${n.domain || ''} ${n.source || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const tbody = document.querySelector('#inventory-table tbody');
  tbody.innerHTML = filtered
    .map((n) => `<tr class="clickable" data-row-node="${escapeHtml(n.id)}">
      <td><code>${escapeHtml(n.id)}</code></td>
      <td>${escapeHtml(n.type)}</td>
      <td>${escapeHtml(n.knowledge_tier)}</td>
      <td>${escapeHtml(n.name)}</td>
      <td>${escapeHtml(n.status || n.state || 'active')}</td>
      <td><code>${escapeHtml(n.source || '')}</code></td>
    </tr>`)
    .join('');

  tbody.querySelectorAll('[data-row-node]').forEach((tr) => {
    tr.addEventListener('click', () => selectNode(tr.dataset.rowNode, { switchToGraph: true }));
  });
}

function syncFilterControls() {
  document.querySelectorAll('.tier-filter').forEach((cb) => {
    cb.checked = state.enabledTiers.has(cb.value);
  });
  document.querySelectorAll('#type-filters .type-chip').forEach((chip) => {
    chip.classList.toggle('active', state.enabledTypes.has(chip.dataset.type));
  });
}

function populateControls() {
  const { graph } = state;

  // Domain dropdown
  const domSelect = document.getElementById('domain-filter');
  const currentDom = domSelect.value;
  domSelect.innerHTML = '<option value="all">All Domains</option>';
  graph.nodes
    .filter((n) => n.type === 'Domain')
    .forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = d.name;
      domSelect.appendChild(opt);
    });
  if ([...domSelect.options].some((o) => o.value === currentDom)) domSelect.value = currentDom;

  // Type chips
  const typeContainer = document.getElementById('type-filters');
  typeContainer.innerHTML = '';
  Object.entries(graph.health.counts_by_type)
    .sort((a, b) => b[1] - a[1])
    .forEach(([type, count]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `type-chip ${state.enabledTypes.has(type) ? 'active' : ''}`;
      btn.dataset.type = type;
      btn.innerHTML = `<span class="type-swatch" style="background:${TYPE_COLORS[type] || '#6b7280'}"></span>${escapeHtml(type)} (${count})`;
      btn.addEventListener('click', () => {
        if (state.enabledTypes.has(type)) state.enabledTypes.delete(type);
        else state.enabledTypes.add(type);
        state.activePreset = null;
        document.querySelectorAll('.preset-btn').forEach((p) => p.classList.remove('active'));
        syncFilterControls();
        renderGraph({ relayout: true });
      });
      typeContainer.appendChild(btn);
    });

  // Inventory type filter
  const invType = document.getElementById('inv-type');
  invType.innerHTML = '<option value="all">All Types</option>';
  Object.keys(graph.health.counts_by_type)
    .sort()
    .forEach((type) => {
      const opt = document.createElement('option');
      opt.value = type;
      opt.textContent = type;
      invType.appendChild(opt);
    });
}

function activateTab(tabName) {
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tabName));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
}

async function loadGraph({ rebuild = false, relayout = false } = {}) {
  const res = await fetch(rebuild ? '/api/rebuild' : '/api/graph', { method: rebuild ? 'POST' : 'GET' });
  state.graph = await res.json();

  const pill = document.getElementById('validation-pill');
  pill.className = `pill ${state.graph.health.valid ? 'pill-valid' : 'pill-invalid'}`;
  pill.textContent = state.graph.health.valid
    ? `VALID · ${state.graph.health.total_nodes} nodes · ${state.graph.health.total_edges} edges`
    : `INVALID · ${state.graph.health.error_count} errors`;

  populateControls();
  renderHealthTab();
  renderInventoryTab();
  renderGraph({ relayout });
}

function setupEvents() {
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  document.getElementById('rebuild-btn').addEventListener('click', () => loadGraph({ rebuild: true, relayout: false }));

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activePreset = btn.dataset.preset;
      state.enabledTypes = new Set(PRESETS[btn.dataset.preset]);
      state.enabledTiers = new Set(['modeled', 'learned', 'delta']);
      state.positions.clear();
      document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
      syncFilterControls();
      renderGraph({ relayout: true });
    });
  });

  document.querySelectorAll('.tier-filter').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.enabledTiers.add(cb.value);
      else state.enabledTiers.delete(cb.value);
      renderGraph({ relayout: true });
    });
  });

  document.getElementById('domain-filter').addEventListener('change', (ev) => {
    state.domainFilter = ev.target.value;
    state.positions.clear();
    renderGraph({ relayout: true });
  });

  document.getElementById('isolate-blast').addEventListener('change', (ev) => {
    state.isolateBlast = ev.target.checked;
    renderGraph({ relayout: true });
  });

  document.getElementById('selection-banner').addEventListener('click', () => selectNode(null));

  document.querySelectorAll('.quick-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectNode(btn.dataset.node));
  });

  // Search autocomplete
  const searchInput = document.getElementById('global-search');
  const searchResults = document.getElementById('search-results');
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q || !state.graph) {
      searchResults.classList.add('hidden');
      return;
    }
    const matches = state.graph.nodes
      .filter((n) => `${n.id} ${n.name} ${n.code || ''}`.toLowerCase().includes(q))
      .slice(0, 12);
    if (!matches.length) {
      searchResults.classList.add('hidden');
      return;
    }
    searchResults.innerHTML = matches
      .map((m) => `<div class="search-item" data-pick="${escapeHtml(m.id)}"><strong>${escapeHtml(m.id)}</strong><span style="color:#8b949e">${escapeHtml(m.type)}</span></div>`)
      .join('');
    searchResults.classList.remove('hidden');
    searchResults.querySelectorAll('[data-pick]').forEach((el) => {
      el.addEventListener('click', () => {
        searchResults.classList.add('hidden');
        searchInput.value = '';
        selectNode(el.dataset.pick, { switchToGraph: true });
      });
    });
  });

  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.search-wrap')) searchResults.classList.add('hidden');
  });

  // SVG Pan, Zoom & Node Drag
  svg.addEventListener('mousedown', (ev) => {
    if (ev.target === svg) {
      state.panning = { startX: ev.clientX - state.transform.x, startY: ev.clientY - state.transform.y };
    }
  });

  window.addEventListener('mousemove', (ev) => {
    if (state.draggingNode) {
      const dx = ev.clientX - state.draggingNode.startX;
      const dy = ev.clientY - state.draggingNode.startY;
      if (Math.hypot(dx, dy) > 4) state.draggingNode.moved = true;
      const pt = clientToGraphCoords(ev.clientX, ev.clientY);
      const pos = state.positions.get(state.draggingNode.id);
      if (pos) {
        pos.x = pt.x + state.draggingNode.offsetX;
        pos.y = pt.y + state.draggingNode.offsetY;
        renderGraph();
      }
    } else if (state.panning) {
      state.transform.x = ev.clientX - state.panning.startX;
      state.transform.y = ev.clientY - state.panning.startY;
      applyTransform();
    }
  });

  window.addEventListener('mouseup', () => {
    if (state.draggingNode && !state.draggingNode.moved) {
      selectNode(state.draggingNode.id);
    }
    state.draggingNode = null;
    state.panning = null;
  });

  svg.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    const factor = ev.deltaY < 0 ? 1.12 : 0.89;
    const rect = svg.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const my = ev.clientY - rect.top;
    const nextScale = Math.min(2.6, Math.max(0.2, state.transform.scale * factor));
    const ratio = nextScale / state.transform.scale;
    state.transform.x = mx - (mx - state.transform.x) * ratio;
    state.transform.y = my - (my - state.transform.y) * ratio;
    state.transform.scale = nextScale;
    applyTransform();
  }, { passive: false });

  document.getElementById('zoom-in').addEventListener('click', () => {
    state.transform.scale = Math.min(2.6, state.transform.scale * 1.2);
    applyTransform();
  });
  document.getElementById('zoom-out').addEventListener('click', () => {
    state.transform.scale = Math.max(0.2, state.transform.scale / 1.2);
    applyTransform();
  });
  document.getElementById('zoom-fit').addEventListener('click', () => {
    fitGraphToViewport(computeVisibleSubgraph().nodes);
  });
  document.getElementById('relayout-btn').addEventListener('click', () => {
    state.positions.clear();
    renderGraph({ relayout: true });
  });

  document.getElementById('inv-search').addEventListener('input', renderInventoryTab);
  document.getElementById('inv-tier').addEventListener('change', renderInventoryTab);
  document.getElementById('inv-type').addEventListener('change', renderInventoryTab);
}

setupEvents();
loadGraph({ relayout: true });
