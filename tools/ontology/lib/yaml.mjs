/**
 * Zero-dependency indentation-aware YAML & Markdown frontmatter parser
 * tailored for structured ontology YAML files and spec frontmatter.
 */

function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle && raw[i - 1] !== '\\') inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trim();
    }
  }
  return raw.trim();
}

export function parseScalar(raw) {
  const val = stripInlineComment(raw);
  if (val === '' || val === 'null' || val === '~') return null;
  if (val === 'true') return true;
  if (val === 'false') return false;
  if (val === '[]') return [];
  if (val === '{}') return {};
  if (val.startsWith('[') && val.endsWith(']')) {
    const inner = val.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((part) => parseScalar(part.trim()));
  }
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    return val.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(val)) {
    return Number(val);
  }
  return val;
}

function preprocessLines(text) {
  const rawLines = text.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const indent = line.match(/^ */)[0].length;
    out.push({ indent, text: stripInlineComment(trimmed), lineNo: i + 1 });
  }
  return out.filter((l) => l.text.length > 0);
}

function splitKeyValue(text) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle && text[i - 1] !== '\\') inDouble = !inDouble;
    else if (ch === ':' && !inSingle && !inDouble && (i === text.length - 1 || /\s/.test(text[i + 1]))) {
      return {
        key: text.slice(0, i).trim().replace(/^['"]|['"]$/g, ''),
        rest: text.slice(i + 1).trim(),
      };
    }
  }
  return null;
}

function parseBlock(lines, startIdx, baseIndent) {
  if (startIdx >= lines.length || lines[startIdx].indent < baseIndent) {
    return { value: null, nextIdx: startIdx };
  }

  const isArray = lines[startIdx].text === '-' || lines[startIdx].text.startsWith('- ');
  if (isArray) {
    const arr = [];
    let idx = startIdx;
    const itemIndent = lines[startIdx].indent;
    while (idx < lines.length && lines[idx].indent === itemIndent && (lines[idx].text === '-' || lines[idx].text.startsWith('- '))) {
      const afterDash = lines[idx].text.slice(1).trim();
      if (!afterDash) {
        const sub = parseBlock(lines, idx + 1, itemIndent + 1);
        arr.push(sub.value);
        idx = sub.nextIdx;
        continue;
      }
      const kv = splitKeyValue(afterDash);
      if (kv) {
        const obj = {};
        if (kv.rest) {
          obj[kv.key] = parseScalar(kv.rest);
          idx += 1;
        } else {
          const nested = parseBlock(lines, idx + 1, itemIndent + 2);
          obj[kv.key] = nested.value;
          idx = nested.nextIdx;
        }
        // Parse remaining sibling properties of this map item
        while (idx < lines.length && lines[idx].indent > itemIndent) {
          const propIndent = lines[idx].indent;
          const propKv = splitKeyValue(lines[idx].text);
          if (!propKv) {
            idx += 1;
            continue;
          }
          if (propKv.rest) {
            obj[propKv.key] = parseScalar(propKv.rest);
            idx += 1;
          } else {
            const sub = parseBlock(lines, idx + 1, propIndent + 1);
            obj[propKv.key] = sub.value ?? [];
            idx = sub.nextIdx;
          }
        }
        arr.push(obj);
      } else {
        arr.push(parseScalar(afterDash));
        idx += 1;
      }
    }
    return { value: arr, nextIdx: idx };
  }

  const map = {};
  let idx = startIdx;
  const mapIndent = lines[startIdx].indent;
  while (idx < lines.length && lines[idx].indent === mapIndent) {
    if (lines[idx].text === '-' || lines[idx].text.startsWith('- ')) break;
    const kv = splitKeyValue(lines[idx].text);
    if (!kv) {
      idx += 1;
      continue;
    }
    if (kv.rest) {
      map[kv.key] = parseScalar(kv.rest);
      idx += 1;
    } else {
      const sub = parseBlock(lines, idx + 1, mapIndent + 1);
      map[kv.key] = sub.value ?? {};
      idx = sub.nextIdx;
    }
  }
  return { value: map, nextIdx: idx };
}

export function parseYaml(text) {
  const lines = preprocessLines(text);
  if (lines.length === 0) return {};
  return parseBlock(lines, 0, lines[0].indent).value ?? {};
}

export function extractFrontmatter(markdown) {
  const normalized = markdown.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { frontmatter: null, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { frontmatter: null, body: normalized };
  }
  const yamlBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  return { frontmatter: parseYaml(yamlBlock), body };
}
