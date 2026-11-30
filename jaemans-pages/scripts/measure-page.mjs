#!/usr/bin/env node
// measure-page.mjs — look at a page the way a person would, then put numbers on it.
//
// Why: a token swap (11.5px → var(--text-xs) = 11.5px) passes every lint and changes no
// pixel. An agent that only reads code will report "applied the design system" and the
// page looks the same. This script makes the visible result the thing that is checked.
//
//   node scripts/measure-page.mjs <url> [--out dir] [--before dir] [--width 1440] [--height 900]
//
// Anything inside [data-measure-skip] is ignored (specimens that show an anti-pattern on purpose).
// Writes <out>/dark.png, <out>/light.png, <out>/mobile.png and <out>/metrics.json, and prints
// a short report. With --before <dir> (an earlier --out) it also prints what changed and the
// share of pixels that changed. Under 1% changed after a "visual" request = not done.
//
// Needs Playwright (npm i -D playwright; npx playwright install chromium). No other deps.

import fs from 'node:fs';
import { createRequire } from 'node:module';
// require() so a globally installed Playwright (or NODE_PATH) also resolves; ESM import would not.
const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';

const args = process.argv.slice(2);
const url = args.find(a => !a.startsWith('--') && !args[args.indexOf(a) - 1]?.startsWith('--'));
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
if (!url) { console.error('usage: measure-page.mjs <url> [--out dir] [--before dir]'); process.exit(2); }
const out = opt('out', 'design-shots/' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-'));
const before = opt('before', null);
const W = +opt('width', 1440), H = +opt('height', 900);
fs.mkdirSync(out, { recursive: true });

const HANGUL = /[ᄀ-ᇿ㄰-㆏가-힯]/;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

const m = await page.evaluate((hangulSrc) => {
  const HANGUL = new RegExp(hangulSrc);
  const root = document.documentElement, cs = getComputedStyle(root);
  const sizes = {}; let min = 1e9, minKo = 1e9; const monoHangul = []; const tiny = [];
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('[data-measure-skip]')) continue;
    const own = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!own) continue;
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const s = getComputedStyle(e); const f = parseFloat(s.fontSize);
    sizes[f] = (sizes[f] || 0) + 1; min = Math.min(min, f);
    if (HANGUL.test(own)) {
      minKo = Math.min(minKo, f);
      if (f < 12 && tiny.length < 5) tiny.push(`${f}px "${own.slice(0, 24)}"`);
      if (/mono/i.test(s.fontFamily.split(',')[0]) && monoHangul.length < 5) monoHangul.push(`"${own.slice(0, 24)}"`);
    }
  }
  // Flattened data — the shapes guidelines/data-shapes.md never adopts.
  const joined = [], idProse = [], glyphFold = [], emojiUI = [];
  const EMOJI = /(?![\u2190-\u21FF\u25A0-\u25FF\u00A9\u00AE\u2122])\p{Extended_Pictographic}/u, ID = /\b[a-z0-9_.-]+:[a-z0-9_.-]+\b/gi;
  const userContent = e => e.closest('.jp-tag,td,blockquote,[data-user-content]');
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('[data-measure-skip]')) continue; // specimens of what not to do
    const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (!own) continue;
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const full = e.textContent.trim();
    const seps = (full.match(/ · | \/ /g) || []).length;
    if (seps > 4 && full.length > 80 && !e.querySelector('li,tr,.jp-tag') && joined.length < 4) joined.push(`"${full.slice(0, 40)}…" (${seps} separators)`);
    const fam = getComputedStyle(e).fontFamily.split(',')[0];
    const ids = (own.match(ID) || []).filter(x => !/^\d/.test(x) && !/^https?:/.test(x));
    if (ids.length >= 3 && !/mono/i.test(fam) && idProse.length < 4) idProse.push(`"${own.slice(0, 40)}…" (${ids.length} IDs)`);
    if (/^[▶▼►▸▾]/.test(own) && glyphFold.length < 4) glyphFold.push(`"${own.slice(0, 30)}"`);
    if (EMOJI.test(own) && !userContent(e) && emojiUI.length < 4) emojiUI.push(`"${own.slice(0, 30)}"`);
  }
  const tallTables = [...document.querySelectorAll('table')].filter(t => t.getBoundingClientRect().height > innerHeight * 2 && !t.closest('.jp-budget'))
    .map(t => `${t.rows.length} rows, ${Math.round(t.getBoundingClientRect().height)}px`).slice(0, 4);
  const pageScreens = +(document.documentElement.scrollHeight / innerHeight).toFixed(1);

  return {
    joined, idProse, glyphFold, emojiUI, tallTables, pageScreens,
    lang: root.lang || '(none)', theme: root.dataset.theme || '(default dark)', brand: root.dataset.brand || '(house)',
    density: root.dataset.density || '(none)', mode: root.dataset.mode || 'console',
    accent: cs.getPropertyValue('--accent').trim(),
    sizes, distinctSizes: Object.keys(sizes).length, minText: min, minHangul: minKo === 1e9 ? null : minKo,
    tinyHangul: tiny, hangulInMono: monoHangul,
    sideways: document.documentElement.scrollWidth > innerWidth + 1,
  };
}, HANGUL.source);

// Which font actually drew the Hangul — the computed font-family only says what was asked for.
const cdp = await ctx.newCDPSession(page);
await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'h1,h2,h3,td,p,li,a,span,div' });
const used = {};
for (const id of nodeIds.slice(0, 400)) {
  try {
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id });
    for (const f of fonts) used[f.familyName] = (used[f.familyName] || 0) + f.glyphCount;
  } catch {}
}
m.renderedFonts = used;

await page.screenshot({ path: path.join(out, 'dark.png'), fullPage: true });
await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(out, 'light.png'), fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
await page.waitForTimeout(300);
m.sidewaysAt390 = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
await page.screenshot({ path: path.join(out, 'mobile.png'), fullPage: false });
fs.writeFileSync(path.join(out, 'metrics.json'), JSON.stringify(m, null, 2));

const flag = (ok, s) => (ok ? '  ok  ' : '  !!  ') + s;
console.log(`\n${url}\n→ ${out}`);
console.log(`lang ${m.lang} · theme ${m.theme} · brand ${m.brand} · density ${m.density} · accent ${m.accent}`);
const koFloor = m.density === '(none)' ? 11.5 : 12;
console.log(flag(m.minHangul === null || m.minHangul >= koFloor, `smallest Hangul ${m.minHangul ?? '—'}px` + (m.tinyHangul.length ? `  e.g. ${m.tinyHangul.join(', ')}` : '')));
console.log(flag(m.distinctSizes <= 8, `${m.distinctSizes} distinct text sizes`));
console.log(flag(!m.hangulInMono.length, `Hangul set in mono: ${m.hangulInMono.length ? m.hangulInMono.join(', ') : 'none'}`));
const list = a => a.length ? a.join(', ') : 'none';
console.log('  — data shapes (guidelines/data-shapes.md)');
console.log(flag(!m.joined.length, `facts joined into a sentence: ${list(m.joined)}`));
console.log(flag(!m.idProse.length, `IDs inside prose: ${list(m.idProse)}`));
console.log(flag(!m.glyphFold.length, `hand-typed ▶/▼ folds: ${list(m.glyphFold)}`));
console.log(flag(!m.tallTables.length, `tables past 2 screens outside .jp-budget: ${list(m.tallTables)}`));
console.log(flag(!m.emojiUI.length, `emoji in UI text: ${list(m.emojiUI)}`));
console.log(`       page length: ${m.pageScreens} screens`);
console.log(flag(!m.sideways && !m.sidewaysAt390, `sideways scroll: 1440 ${m.sideways ? 'YES' : 'no'} · 390 ${m.sidewaysAt390 ? 'YES' : 'no'}`));
console.log('       fonts that drew glyphs: ' + Object.entries(used).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · '));

if (before) {
  const prev = JSON.parse(fs.readFileSync(path.join(before, 'metrics.json'), 'utf8'));
  for (const k of ['accent', 'brand', 'density', 'minText', 'minHangul', 'distinctSizes'])
    if (String(prev[k]) !== String(m[k])) console.log(`  Δ ${k}: ${prev[k]} → ${m[k]}`);
  // Pixel diff in the browser itself, so no image library is needed.
  const diffPage = await ctx.newPage();
  const share = await diffPage.evaluate(async ([a, b]) => {
    const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height);
    const px = img => { const c = new OffscreenCanvas(w, h), x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h).data; };
    const da = px(ia), db = px(ib); let n = 0;
    for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 24) n++;
    return n / (w * h) + (ia.height !== ib.height ? 0.0001 : 0);
  }, ['data:image/png;base64,' + fs.readFileSync(path.join(before, 'dark.png')).toString('base64'),
      'data:image/png;base64,' + fs.readFileSync(path.join(out, 'dark.png')).toString('base64')]);
  const pct = (share * 100).toFixed(1);
  console.log(flag(share >= 0.01, `pixels changed vs before: ${pct}%` + (share < 0.01 ? '  ← the page looks the same; a visual request is not done' : '')));
}
await browser.close();
