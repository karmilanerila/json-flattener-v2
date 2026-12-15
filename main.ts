import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const rows = JSON.parse(readFileSync(inDir + '/' + name, 'utf8'));

const colIdx = Object.create(null);
const colNames = [];
const rowIdx = [];
const rowCell = [];
const special = /[",\n\r]/;

function esc(s) {
  return special.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

const root = { id: -1, kids: Object.create(null), name: '' };

function walk(obj, node, idxs, cells) {
  for (const k in obj) {
    const v = obj[k];
    let kid = node.kids[k];
    if (kid === undefined) {
      kid = { id: -1, kids: Object.create(null), name: node.name ? node.name + '.' + k : k };
      node.kids[k] = kid;
    }
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, kid, idxs, cells);
    } else {
      if (kid.id < 0) {
        let id = colIdx[kid.name];
        if (id === undefined) {
          id = colNames.length;
          colIdx[kid.name] = id;
          colNames.push(kid.name);
        }
        kid.id = id;
      }
      idxs.push(kid.id);
      if (v === null) cells.push('');
      else if (typeof v === 'string') cells.push(esc(v));
      else if (Array.isArray(v)) cells.push(esc(JSON.stringify(v)));
      else cells.push(String(v));
    }
  }
}

for (let r = 0; r < rows.length; r++) {
  const idxs = [];
  const cells = [];
  walk(rows[r], root, idxs, cells);
  rowIdx.push(idxs);
  rowCell.push(cells);
}

const sorted = colNames.slice().sort();
const nCols = sorted.length;
const remap = new Int32Array(nCols);
for (let i = 0; i < nCols; i++) remap[colIdx[sorted[i]]] = i;

const parts = [];
const header = new Array(nCols);
for (let i = 0; i < nCols; i++) header[i] = esc(sorted[i]);
parts.push(header.join(','));

if (nCols <= 128) {
  const line = new Array(nCols);
  for (let r = 0; r < rows.length; r++) {
    line.fill('');
    const idxs = rowIdx[r];
    const cells = rowCell[r];
    for (let i = 0; i < idxs.length; i++) line[remap[idxs[i]]] = cells[i];
    parts.push(line.join(','));
  }
} else {
  for (let r = 0; r < rows.length; r++) {
    const idxs = rowIdx[r];
    const cells = rowCell[r];
    const order = new Array(idxs.length);
    for (let i = 0; i < idxs.length; i++) order[i] = i;
    order.sort((a, b) => remap[idxs[a]] - remap[idxs[b]]);
    let s = '';
    let cur = 0;
    for (let i = 0; i < order.length; i++) {
      const p = remap[idxs[order[i]]];
      if (i === 0) { if (p > 0) s += ','.repeat(p); }
      else s += ','.repeat(p - cur + 1);
      s += cells[order[i]];
      cur = p + 1;
    }
    if (order.length === 0) s = ','.repeat(nCols - 1);
    else if (cur < nCols) s += ','.repeat(nCols - cur);
    parts.push(s);
  }
}

writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), parts.join('\n') + '\n');
