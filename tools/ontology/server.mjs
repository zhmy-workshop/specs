import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileOntology, analyzeImpact, renderMarkdownReport } from './compiler.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uiDir = path.join(__dirname, 'ui');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

export function startOntologyServer(specsRoot, { host = '127.0.0.1', port = 4173 } = {}) {
  let cachedGraph = compileOntology(specsRoot);

  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', `http://${host}:${port}`);
    const pathname = reqUrl.pathname;

    if (pathname === '/api/graph') {
      cachedGraph = compileOntology(specsRoot);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(cachedGraph));
      return;
    }

    if (pathname === '/api/rebuild' && (req.method === 'POST' || req.method === 'GET')) {
      cachedGraph = compileOntology(specsRoot);
      if (cachedGraph.health.valid) {
        const distDir = path.join(specsRoot, 'ontology', 'dist');
        fs.mkdirSync(distDir, { recursive: true });
        fs.writeFileSync(path.join(distDir, 'ontology-graph.json'), JSON.stringify(cachedGraph, null, 2), 'utf8');
        fs.writeFileSync(path.join(distDir, 'ONTOLOGY-REPORT.md'), renderMarkdownReport(cachedGraph), 'utf8');
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(cachedGraph));
      return;
    }

    if (pathname === '/api/impact') {
      const nodeQuery = reqUrl.searchParams.get('node') || '';
      if (!nodeQuery) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Missing ?node= query parameter' }));
        return;
      }
      const impact = analyzeImpact(cachedGraph, nodeQuery);
      if (!impact) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: `Node '${nodeQuery}' not found` }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(impact));
      return;
    }

    // Serve static UI files safely inside uiDir
    const relFile = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const targetPath = path.resolve(uiDir, relFile);
    if (!targetPath.startsWith(uiDir + path.sep) && targetPath !== uiDir) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(targetPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(targetPath).pipe(res);
  });

  server.listen(port, host, () => {
    console.log(`zhmy-workshop Ontology Manager UI running at http://${host}:${port}/`);
    console.log(`Loaded ${cachedGraph.health.total_nodes} nodes and ${cachedGraph.health.total_edges} typed edges (valid=${cachedGraph.health.valid}).`);
  });

  return server;
}
