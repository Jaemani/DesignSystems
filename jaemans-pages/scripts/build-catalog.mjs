#!/usr/bin/env node
// build-catalog.mjs — list everything the viewer (index.html) shows, in catalog.json.
//
//   node scripts/build-catalog.mjs            (run from anywhere; writes <repo>/catalog.json)
//
// Reads, never guesses: card titles come from each page's `<!-- @dsCard … -->` marker,
// template names from `<!-- @template … -->`, doc titles from the first `# ` heading.
// Run it after adding a card, doc, template or font. No dependencies.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = p => path.relative(root, p).split(path.sep).join('/');
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['node_modules', 'site', 'scraps', 'vendor'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};
const attrs = s => Object.fromEntries([...s.matchAll(/(\w+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
const files = walk(root);

// Cards: any page whose first comment is a @dsCard marker.
const cards = [];
for (const f of files.filter(f => f.endsWith('.html'))) {
  const head = fs.readFileSync(f, 'utf8').slice(0, 600);
  const m = head.match(/<!--\s*@dsCard([^>]*)-->/);
  if (!m) continue;
  const a = attrs(m[1]);
  const [w, h] = (a.viewport || '700x400').split('x').map(Number);
  cards.push({ path: rel(f), group: a.group || 'Other', name: a.name || path.basename(f, '.html'), subtitle: a.subtitle || '', width: w, height: h });
}

// Full pages that are not cards but are meant to be opened.
const pages = [
  ['guidelines/ko-en-candidates.html', '한·영 밀도 후보', '밀도 · 언어 · 테마 · 브랜드를 바꿔 보는 콘솔 화면'],
  ['guidelines/data-shapes.html', '데이터 모양', '채택하지 않는 모양과 대체 패턴'],
  ['guidelines/_contrast-sweep.html', 'Contrast sweep', '모든 텍스트 토큰 × 표면 × 테마 대비 측정'],
  ['guidelines/_mobile-audit.html', 'Mobile audit', '390px에서 가로 스크롤 · 탭 영역 · 글자 크기 검사'],
].filter(([p]) => fs.existsSync(path.join(root, p))).map(([p, name, subtitle]) => ({ path: p, name, subtitle }));

// Templates: the @template marker inside each .dc.html.
const templates = files.filter(f => f.endsWith('.dc.html')).map(f => {
  const s = fs.readFileSync(f, 'utf8');
  const a = attrs((s.match(/<!--\s*@template([^>]*)-->/) || [, ''])[1]);
  return { path: rel(f), name: a.name || path.basename(f, '.dc.html'), subtitle: a.description || '', width: 1440, height: 900 };
});

// Docs: markdown with a heading, outside components/ (component guides are listed per card).
const docs = files.filter(f => f.endsWith('.md') && !rel(f).startsWith('components/') && !rel(f).startsWith('assets/'))
  .map(f => {
    const s = fs.readFileSync(f, 'utf8');
    const t = (s.match(/^#\s+(.+)$/m) || [, path.basename(f, '.md')])[1].trim();
    const r = rel(f);
    const section = r === 'readme.md' || r === 'README.md' ? 'overview' : r.startsWith('guidelines/') || ['SKILL.md', 'CHANGELOG.md'].includes(r) ? 'guides' : 'notes';
    return { path: r, title: t, section };
  })
  .sort((a, b) => (a.section === 'overview' ? -1 : 0) - (b.section === 'overview' ? -1 : 0) || a.path.localeCompare(b.path));

// Component guides: <Comp>.prompt.md beside each component.
const components = files.filter(f => f.endsWith('.prompt.md')).map(f => {
  const r = rel(f);
  return { name: path.basename(f, '.prompt.md'), group: r.split('/')[1], guide: r, types: r.replace('.prompt.md', '.d.ts') };
}).sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name));

// Fonts.
const fonts = files.filter(f => /\.(woff2?|ttf|otf)$/.test(f)).map(f => ({ path: rel(f), file: path.basename(f), bytes: fs.statSync(f).size }));

const catalog = {
  generated: new Date().toISOString(),
  title: "Jaeman's Pages",
  cards, pages, templates, docs, components, fonts,
};
fs.writeFileSync(path.join(root, 'catalog.json'), JSON.stringify(catalog, null, 2));
console.log(`catalog.json · ${cards.length} cards · ${pages.length} pages · ${templates.length} templates · ${docs.length} docs · ${components.length} components · ${fonts.length} fonts`);
