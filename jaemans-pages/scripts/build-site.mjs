#!/usr/bin/env node
// build-site.mjs — a copy of the system that runs with no network: for hosting the viewer
// somewhere that blocks CDNs, or for opening it offline.
//
//   node scripts/build-site.mjs        → <repo>/site/
//
// What it does, and nothing else:
//   1. refreshes catalog.json (scripts/build-catalog.mjs)
//   2. copies the repo into site/ (not .git, scraps, site itself)
//   3. renames any path segment that starts with "_" to start with "x_" (some hosts, Claude
//      artifacts among them, reserve the _ prefix) and rewrites references to those names
//   4. in every .html / .js copy, points https://unpkg.com/<pkg>/<file> at vendor/<pkg>/<file>,
//      relative to that file. vendor/ holds the exact bytes unpkg serves, so the pages'
//      integrity="sha384-…" attributes still match.
// The source files keep their CDN URLs; only site/ is rewritten.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'site');
execFileSync(process.execPath, [path.join(root, 'scripts/build-catalog.mjs')], { stdio: 'inherit' });

fs.rmSync(out, { recursive: true, force: true });
// Names with a leading underscore, collected first so references to them can be rewritten.
const underscored = new Set();
(function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.git', 'scraps', 'node_modules', 'vendor'].includes(e.name) || (dir === root && e.name === 'site') || e.name.startsWith('.')) continue;
    if (e.name.startsWith('_')) underscored.add(e.name);
    if (e.isDirectory()) scan(path.join(dir, e.name));
  }
})(root);
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const renameRe = underscored.size ? new RegExp(`(?<![\\w-])(${[...underscored].map(esc).join('|')})(?![\\w-])`, 'g') : null;
const hostPath = r => r.split('/').map(seg => seg.startsWith('_') ? 'x' + seg : seg).join('/');
const skip = new Set(['.git', 'site', 'scraps', 'node_modules', '.DS_Store', 'design-shots']);
let copied = 0, rewritten = 0;
const missing = new Set();
(function copy(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(e.name) && (dir === root || e.name !== 'site') || e.name.startsWith('.') || e.name.endsWith('.tar.gz')) continue;
    const src = path.join(dir, e.name), dst = path.join(out, hostPath(path.relative(root, src).split(path.sep).join('/')));
    if (e.isDirectory()) { copy(src); continue; }
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    if (/\.(html|js|css|json|md)$/.test(e.name) && !src.includes(`${path.sep}vendor${path.sep}`)) {
      let text = fs.readFileSync(src, 'utf8');
      if (renameRe) text = text.replace(renameRe, m => 'x' + m);
      const up = path.relative(path.dirname(src), root).split(path.sep).join('/');
      const prefix = (up ? up + '/' : '') + 'vendor/';
      const next = text.replace(/https:\/\/unpkg\.com\/([^"'`\s)]+)/g, (m, p) => {
        if (!fs.existsSync(path.join(root, 'vendor', p))) { missing.add(p); return m; }
        return prefix + p;
      });
      if (next !== text) rewritten++;
      fs.writeFileSync(dst, next);
    } else fs.copyFileSync(src, dst);
    copied++;
  }
})(root);
console.log(`site/ · ${copied} files · ${rewritten} pointed at vendor/`);
if (missing.size) console.log('not vendored (still on the CDN): ' + [...missing].join(', '));
