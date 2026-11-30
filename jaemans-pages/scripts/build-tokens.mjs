#!/usr/bin/env node
// Regenerates tokens.json from tokens/*.css (the files styles.css imports, in import order).
//   node scripts/build-tokens.mjs            write tokens.json
//   node scripts/build-tokens.mjs --check    exit 1 if tokens.json is stale or its version != CHANGELOG top
//   node scripts/build-tokens.mjs --out FILE write somewhere else (for diffing)
//
// What counts as a token: a CSS custom property (--name) declared in a rule. Everything else
// (@font-face, @import, element/class rules, non-custom declarations) is not a token and is skipped.
// Scope key: the rule's selector. ":root" becomes "base". `.light…` alternatives are dropped when a
// [data-theme="light"] twin exists. Rules inside an @media/@supports block get the key
// `@media (…) → <selector>` so a media override never overwrites the base value.
// Later declarations of the same name in the same scope win (import order), as in the cascade.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const check = args.includes('--check');
const outPath = args.includes('--out') ? args[args.indexOf('--out') + 1] : join(root, 'tokens.json');
const read = (p) => readFileSync(join(root, p), 'utf8');

const changelog = read('CHANGELOG.md');
const version = (changelog.match(/^## (\d+\.\d+\.\d+)\b/m) || [])[1];
if (!version) { console.error('build-tokens: no "## x.y.z" heading in CHANGELOG.md'); process.exit(2); }

const files = [...read('styles.css').matchAll(/@import\s+url\("\.\/(tokens\/[^"]+\.css)"\)/g)].map((m) => m[1]);

const splitTop = (s, sep) => { // split on sep outside (), [], quotes
  const out = []; let d = 0, q = null, cur = '';
  for (const c of s) {
    if (q) { if (c === q) q = null; cur += c; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '(' || c === '[') d++; if (c === ')' || c === ']') d--;
    if (c === sep && d === 0) { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur); return out;
};
const ws = (s) => s.replace(/\s+/g, ' ').trim();

function scopeKey(sel, media) {
  let alts = splitTop(sel, ',').map(ws).filter(Boolean);
  const dropped = alts.filter((a) => !/^\.light(?![\w-])/.test(a));
  if (dropped.length) alts = dropped;
  let key = alts.join(', ');
  if (key === ':root') key = 'base';
  return media.length ? `${media.join(' ')} → ${key}` : key;
}

const scopes = {};
function add(key, decls) {
  const s = (scopes[key] ??= {});
  for (const d of splitTop(decls, ';')) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const name = d.slice(0, i).trim();
    if (!name.startsWith('--')) continue;
    s[name.slice(2)] = ws(d.slice(i + 1));
  }
}

for (const f of files) {
  const css = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
  // walk blocks: stack of {prelude, kind}
  const stack = []; let buf = '';
  for (const c of css) {
    if (c === '{') {
      const prelude = ws(buf); buf = '';
      const kind = /^@(media|supports|layer|container)/.test(prelude) ? 'group' : prelude.startsWith('@') ? 'skip' : 'rule';
      stack.push({ prelude, kind, body: '' });
    } else if (c === '}') {
      const top = stack.pop();
      if (top && top.kind === 'rule' && !stack.some((s) => s.kind === 'skip')) {
        const media = stack.filter((s) => s.kind === 'group').map((s) => s.prelude);
        add(scopeKey(top.prelude, media), top.body + buf);
      }
      buf = '';
    } else if (c === ';' && !stack.length) { buf = ''; } // top-level @import
    else if (stack.length && stack[stack.length - 1].kind === 'rule') buf += c; // collect declarations
    else buf += c;
  }
}
// drop empty scopes
for (const k of Object.keys(scopes)) if (!Object.keys(scopes[k]).length) delete scopes[k];

let old = {};
try { old = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8')); } catch {}
const out = {
  $schema: old.$schema ?? 'https://jaeman.dev/pages-tokens/v1',
  name: old.name ?? "Jaeman's Pages",
  version,
  note: 'Generated from tokens/*.css by scripts/build-tokens.mjs. "base" is :root; every other key is the CSS scope selector the values apply under; a key of the form "@media (…) → <selector>" applies only inside that media query. Values are CSS strings, including var() references — resolve them against the same scope chain the CSS uses.',
  scopes,
};
const text = JSON.stringify(out, null, 2) + '\n';
const names = new Set(Object.values(scopes).flatMap((s) => Object.keys(s)));
const total = Object.values(scopes).reduce((n, s) => n + Object.keys(s).length, 0);
const summary = `${names.size} tokens, ${total} scoped values across ${Object.keys(scopes).length} scopes (v${version})`;

if (check) {
  let cur = ''; try { cur = readFileSync(outPath, 'utf8'); } catch {}
  if (cur !== text) {
    let curV = '?'; try { curV = JSON.parse(cur).version; } catch {}
    console.error(`build-tokens --check: tokens.json is out of date (file v${curV}, CHANGELOG v${version}). Run: node scripts/build-tokens.mjs`);
    process.exit(1);
  }
  console.log(`build-tokens --check: ok — ${summary}`);
} else {
  writeFileSync(outPath, text);
  console.log(`build-tokens: wrote ${outPath} — ${summary}`);
}
