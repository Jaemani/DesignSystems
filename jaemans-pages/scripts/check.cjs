/* Jaeman's Pages — offline adherence check.

   Zero dependencies. Run from anywhere:
     node path/to/design-system/scripts/check.cjs <dir-or-file> [...more]
     node scripts/check.cjs src --strict        # warnings fail too

   It checks the rules a reviewer would otherwise have to remember — the ones that
   drifted most during the system's own build. Errors exit 1. Warnings print but pass
   unless --strict. Suppress one line with a trailing comment containing:  jp-allow <rule-id>

   It is a text scanner, not a parser: fast, dumb, and deliberately conservative.
   A false positive costs a jp-allow comment; a false negative costs a drifted product. */

const { readFileSync, readdirSync, statSync } = require('fs');
const { join, extname, relative, sep } = require('path');

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const targets = args.filter((a) => !a.startsWith('--'));
if (!targets.length) {
  console.log('usage: node scripts/check.cjs <dir-or-file> [...] [--strict]');
  process.exit(2);
}

const EXT = new Set(['.css', '.scss', '.jsx', '.tsx', '.js', '.ts', '.html', '.vue', '.svelte', '.astro', '.md', '.mdx', '.liquid', '.njk']);
const SKIP_DIR = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.svelte-kit', 'coverage', '_site', '.astro', 'vendor']);
/* Token source files are where raw values are SUPPOSED to live. */
const TOKEN_FILE = (p) => /(^|[\\/])tokens[\\/].+\.css$/.test(p) || /(^|[\\/])(_ds_bundle|tokens)\.(js|json)$/.test(p);

const RULES = [
  {
    id: 'raw-color', level: 'error',
    why: 'Colours come from tokens. A raw value will not follow theme, mode or brand.',
    /* Only in a styling position — a hex string shown as content (a token table, "build #482") is data. */
    test: (line, ctx) => !ctx.token && !ctx.md && /(color|background|fill|stroke|border|shadow|outline|stopColor|stop-color|caret)[\w-]*['"]?\s*[:=]\s*[^;,}]*?((?<![\w-])#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\brgba?\(\s*\d|\bhsla?\(\s*\d|\boklch\(\s*[\d.])/i.test(stripUrls(line)),
  },
  {
    id: 'raw-font-size', level: 'error',
    why: 'Use --text-* — raw px also bypasses the mobile type floor.',
    test: (line, ctx) => !ctx.token && (/font-size\s*:\s*\d+(\.\d+)?(px|rem|em)\b/i.test(line) || /fontSize\s*:\s*['"]?\d+(\.\d+)?(px)?['"]?\s*[,}]/.test(line)),
  },
  {
    id: 'raw-font-family', level: 'error',
    why: 'Use --font-sans / -serif / -mono / -display / -label.',
    test: (line, ctx) => !ctx.token && /font-family\s*:\s*(?!\s*var\(|\s*inherit|\s*unset)/i.test(line) || !ctx.token && /fontFamily\s*:\s*['"](?!var\()/.test(line),
  },
  {
    id: 'raw-radius', level: 'error',
    why: 'Use a --radius-* role (chip, field, control, card, media, pill).',
    /* 1–2px is mark-scale (swatches, bars) and deliberately below the role scale. */
    test: (line, ctx) => !ctx.token && (/border-radius\s*:\s*([3-9]|\d{2,})px/i.test(line) || /borderRadius\s*:\s*['"]?([3-9]|\d{2,})(px)?['"]?\s*[,}]/.test(line)),
  },
  {
    id: 'raw-shadow', level: 'error',
    why: 'Use --shadow-1/2/3 or --shadow-lip. Elevation is a scale, not a value.',
    /* A shadow built from a token colour (focus rings, hairline insets) is fine. */
    test: (line, ctx) => !ctx.token && (/box-shadow\s*:\s*(?!none)[^;}]*$/i.test(line.replace(/box-shadow\s*:[^;}]*var\(--[^;}]*/gi, '')) || /boxShadow\s*:\s*['"](?!none)[^'"]*['"]/.test(line.replace(/boxShadow\s*:\s*['"][^'"]*var\(--[^'"]*['"]/g, ''))),
  },
  {
    id: 'foreign-icons', level: 'error',
    why: 'Lucide only, at stroke 1.5. One verb, one glyph.',
    test: (line) => /from\s+['"](react-icons|@heroicons|@fortawesome|@mui\/icons|phosphor-react|@phosphor-icons|@tabler\/icons|feather-icons|bootstrap-icons|@radix-ui\/react-icons)/.test(line) || /class=["'][^"']*\b(fa|fas|far|material-icons|bi|ti)\s+(fa|bi|ti)-/.test(line),
  },
  {
    id: 'tailwind-palette', level: 'error',
    why: 'Tailwind default colours are not system colours. Use the preset: bg-surface-1, text-text-muted, …',
    test: (line) => /\b(bg|text|border|ring|fill|stroke|from|to|via|divide|outline|decoration|shadow)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/.test(line),
  },
  {
    id: 'emoji', level: 'error',
    why: 'No emoji in UI. Use a Lucide glyph, or nothing.',
    test: (line, ctx) => !ctx.md && /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u.test(line.replace(/[↑↓←→↵⌘⌥⇧⌃✓✕·—–…]/g, '')),
  },
  {
    id: 'faint-text', level: 'warn',
    why: '--text-faint is for hairlines, separators, placeholders, field icons and empty-Figure labels only. If a reader parses it, use --text-muted.',
    /* Separators and field icons are the legitimate uses; skip lines that are plainly one of those. */
    test: (line) => /color\s*:\s*['"]?var\(--text-faint\)/.test(line) && !/>\s*[·/|—]\s*</.test(line) && !/<Icon\b|data-lucide|placeholder/.test(line),
  },
  {
    id: 'bare-1fr', level: 'warn',
    why: 'A bare 1fr keeps its min-content floor; one long word pushes the column past the edge. Write minmax(0,1fr).',
    test: (line) => /grid-?[tT]emplate-?[cC]olumns\s*:\s*[^;}\n]*(?<!minmax\(0,\s?)(?<![\w(,])1fr/.test(line) && !/minmax\(0,\s?1fr\)/.test(line.replace(/repeat\(\d+,\s*minmax\(0,\s?1fr\)\)/g, '')) ,
  },
  {
    id: 'inline-flex-nowrap', level: 'warn',
    why: 'An inline flex row without flex-wrap lays children past the edge on a phone — and no width check can see it.',
    /* Only wide rows (gap ≥ 12) — a tight gap is an icon+label cluster that never wraps. */
    test: (line, ctx) => ctx.jsx && /display\s*:\s*['"]flex['"]/.test(line) && !/flexWrap|flexDirection\s*:\s*['"]column/.test(line) && /gap\s*:\s*(1[2-9]|[2-9]\d|['"]var\(--space-([4-9]|1\d))/.test(line),
  },
  {
    id: 'bare-img', level: 'warn',
    why: 'Images go in a Figure / .jp-figure — it owns the radius, border, caption measure and placeholder.',
    test: (line, ctx) => !ctx.md && /<img\b/i.test(line) && !/jp-figure|jp-avatar|alt=["']["']|aria-hidden/.test(line),
  },
  {
    id: 'raw-duration', level: 'warn',
    why: 'Use --duration-* and --ease-*. Motion is a scale.',
    test: (line, ctx) => !ctx.token && /transition\s*:\s*[^;]*\b\d{2,4}ms\b/.test(line) && !/var\(--duration/.test(line),
  },
  {
    id: 'second-tooltip', level: 'warn',
    why: 'Charts have one readout (.jp-chart-readout) and one legend (ChartLegend / .jp-legend). Do not write another.',
    test: (line) => /from\s+['"](recharts|chart\.js|react-chartjs-2|victory|@nivo|apexcharts|echarts|highcharts)/.test(line),
  },
];

function stripUrls(line) { return line.replace(/url\([^)]*\)/g, '').replace(/https?:\/\/\S+/g, '').replace(/&#x?[0-9a-f]+;/gi, ''); }

function walk(p, out) {
  let st;
  try { st = statSync(p); } catch (e) { return; }
  if (st.isDirectory()) {
    const base = p.split(sep).pop();
    if (SKIP_DIR.has(base)) return;
    for (const f of readdirSync(p)) walk(join(p, f), out);
  } else if (EXT.has(extname(p))) out.push(p);
}

const files = [];
for (const t of targets) walk(t, files);

const hits = [];
for (const f of files) {
  const ext = extname(f);
  const ctx = { token: TOKEN_FILE(f), md: ext === '.md' || ext === '.mdx', jsx: ['.jsx', '.tsx', '.js', '.ts'].includes(ext) };
  if (/\.min\.|_ds_bundle|_adherence|check\.mjs$/.test(f)) continue;
  const src = readFileSync(f, 'utf8');
  let inComment = false, inFence = false;
  src.split('\n').forEach((line, i) => {
    if (ctx.md) { if (/^\s*```/.test(line)) inFence = !inFence; if (!inFence) return; }
    const t = line.trim();
    if (inComment) { if (t.includes('*/')) inComment = false; return; }
    if (t.startsWith('/*') && !t.includes('*/')) { inComment = true; return; }
    if (t.startsWith('//') || t.startsWith('*') || t.startsWith('<!--')) return;
    for (const r of RULES) {
      if (line.includes('jp-allow ' + r.id) || line.includes('jp-allow all')) continue;
      if (r.test(line, ctx)) hits.push({ f, n: i + 1, r, line: t.slice(0, 110) });
    }
  });
}

const errs = hits.filter((h) => h.r.level === 'error');
const warns = hits.filter((h) => h.r.level === 'warn');
const byRule = {};
for (const h of hits) (byRule[h.r.id] = byRule[h.r.id] || []).push(h);

const cwd = process.cwd();
for (const [id, list] of Object.entries(byRule)) {
  const r = list[0].r;
  console.log(`\n${r.level === 'error' ? '✕' : '!'} ${id}  (${list.length})  — ${r.why}`);
  for (const h of list.slice(0, 25)) console.log(`   ${relative(cwd, h.f)}:${h.n}   ${h.line}`);
  if (list.length > 25) console.log(`   … ${list.length - 25} more`);
}
console.log(`\n${files.length} files · ${errs.length} errors · ${warns.length} warnings${strict ? ' (strict)' : ''}`);
if (!hits.length) console.log('Clean.');
process.exit(errs.length || (strict && warns.length) ? 1 : 0);
