# Changelog

Semver. **Major** — a token renamed or removed, a component prop renamed, a class removed. **Minor** — new tokens, components, classes, guidelines. **Patch** — a value adjusted (contrast, spacing) with no name change.

An external copy of this system records its version in `tokens.json → version`. To update a copy: read the entries above that version, then replace `styles.css`, `tokens/`, `components/`, `assets/fonts/`, `guidelines/`, `scripts/` wholesale. Never merge by hand — the project's own overrides belong in its own files (`brand.css`, its components), which this replacement does not touch.

## 2.5.2 — 2026-12-01

**Fixed**
- `tokens/base.css`: `[hidden]` now wins over component `display` rules. A row with the `hidden` attribute stayed visible whenever its class set `display` (`.jp-ledger-item`, `.jp-ledger-group`, cards, chips), so a script filter on a Collection appeared to do nothing. Found on jaemani.com's writing filter.

## 2.5.1 — 2026-12-01

**Fixed**
- Blog integration (`integrations/jekyll`): dates, categories, the "why" note, the pager direction and the ledger footer were `--text-faint`, which rule `faint-text` keeps for marks nobody reads. They are `--text-muted` now; list markers and the empty mark stay faint. Found when jaemani.com adopted the ledger and its own lint flagged it.
- `hangul.css` / `hanzi.css`: the integration's dek, `h3` and pull quote set Korean and Chinese in synthetic italic. They are upright under `lang="ko"` / `lang="zh"`.

## 2.5.0 — 2026-12-01

**Added**
- `.jp-menu` (`components/components.css`) and `Menu` (`components/navigation/Menu.jsx`): a drawn dropdown on `<details>`. The list looks the same on every device, unlike `Select`, which opens the platform picker. For language, sort and view choices; `Select` stays the form field. Works without script.
- `.jp-menu-check`, `.jp-menu-key`: selected-item mark and a mono hint (a language code) on the right.
- `assets/theme.js` closes an open `.jp-menu` on an outside click or Escape.
- Navigation card shows the Menu.

**Note**
- `_ds_bundle.js` is not rebuilt in this release, so `Menu` is not in the bundle yet. The card shows the static markup.

## 2.4.2 — 2026-12-01

**Fixed**
- The 2.4.1 `measure-page.mjs` change for `©` / `®` / `™` was recorded here but did not reach the file. It is in the file now.
- `tokens/hanzi.css`: Hangul on a Chinese page (a Korean project name, say) fell to an OS CJK face. Pretendard and Noto Serif KR now follow the Chinese faces in the stacks, so they receive Hangul only and the Chinese faces keep CJK punctuation.

## 2.4.1 — 2026-12-01

**Fixed**
- `measure-page.mjs` flagged `©`, `®` and `™` as emoji. They are Extended_Pictographic but render as text; they are now exempt.

**Docs**
- `interop.md`, `korean.md`: a bundler drops the remote Google Fonts `@import` in `hangul.css` / `hanzi.css` without a warning, so Korean serif headings silently fall back to an OS Myeongjo. Link the font URLs from `<head>`.

## 2.4.0 — 2026-12-01

Korean pages that do not read yellow, Chinese pages, and a language switch. Prompted by jaemani.com, where a correctly-tokened Korean Editorial page still read khaki: the warm secondary/muted greys were tuned for Latin ink density, the Korean serif fell back to an OS Myeongjo because the site's CSP blocked Google Fonts, and copper had spread from small marks to buttons, award boxes and link rows.

**Added**
- `tokens/hanzi.css` — Simplified Chinese layer under `lang="zh"`: Noto Sans SC / Noto Serif SC (Google Fonts, sliced) for Hanzi only, Pretendard removed from the stacks (it would draw CJK punctuation), the Korean ramp floor, tracking, leading, sans labels, no uppercase, no synthetic italic.
- `.jp-langswitch` (`components/layout.css`) — KO / EN / CN codes in the site header, mono micro-label register, current language in primary.
- Rule 42: display-sized Hangul and Hanzi are `--text-primary`. Rule 3 now states the accent budget (small marks, about three kinds per Editorial view).
- `guidelines/korean.md`: why Korean Editorial reads yellow and what to do; Chinese section.

**Changed**
- `tokens/hangul.css`: under `lang="ko"`, Editorial `--text-secondary` / `--text-muted` / `--code-text` keep their lightness and drop most chroma (dark `#D3CFC9` / `#A39F99`, light `#4C4945` / `#65615C`). Latin pages are unchanged.
- Rule 4 lists the two Hanzi faces.

## 2.3.0 — 2026-11-29

Korean pages and the correction loop. Prompted by a personal ops dashboard where repeated "apply the design system" requests produced token swaps that changed no pixel, while the real problems — 10–11.5px Hangul in OS fallback fonts, an `indigo` accent — broke no rule.

**Added**
- `tokens/hangul.css` — Pretendard for Hangul glyphs only (`unicode-range`; Latin stays Geist, metrics match), Noto Serif KR for serif Hangul, and under `lang="ko"`: ramp floor 11.5/12.5px, display tracking −1.5%, label tracking +0.02em, leading 1.25/1.6/1.85, labels in sans, no uppercase, `keep-all` breaking, measure 36em.
- `tokens/density.css` — `data-density="tight|balanced|airy"`: type ramp and spacing roles move together. New roles `--row-pad-y`, `--nav-item-height` (fallbacks keep the old values).
- `assets/fonts/PretendardVariable.woff2` + licence (OFL).
- `scripts/measure-page.mjs` — renders the page (dark, light, 390px), reports smallest Hangul, Hangul set in mono, distinct sizes, sideways scroll, the fonts that actually drew glyphs, and pixel change against an earlier run.
- `guidelines/korean.md`, `guidelines/correction.md`, `guidelines/ko-en-candidates.html`.
- **Viewer.** `index.html` browses the whole system (cards, templates, kits, guides, fonts) with a theme/mode switch that reaches every preview; `scripts/build-catalog.mjs` writes the `catalog.json` it reads; `scripts/build-site.mjs` makes an offline copy against `vendor/`.
- Rules 39–49.
- **Data shapes (the adoption gate).** `guidelines/data-shapes.md` + `.html`, `components/data-shapes.css` (`.jp-disclosure`, `.jp-kv`, `.jp-subtable`, `.jp-id`, `.jp-cell-stack`, `.jp-taglist`, `.jp-events`, `.jp-raw`, `.jp-budget`). `measure-page.mjs` now flags facts joined into sentences, IDs in prose, hand-typed ▶/▼, tables past two screens outside `.jp-budget`, emoji in UI text; `[data-measure-skip]` exempts specimens.

**Fixed**
- `tokens.json` was stale at 2.2.2 (no density/hangul tokens, some 2.2.x values missing) and flattened `@media` overrides into `base` (e.g. `duration-*` read `0ms`, `page-pad-x` read `20px`). It is now regenerated by `scripts/build-tokens.mjs` (`--check` fails when stale or when its version differs from this file's top heading). Media overrides are separate scopes keyed `@media (…) → <selector>`; `base` holds only unconditional values. Token counts: 240 tokens, 679 scoped values, 23 scopes.

**Changed**
- `brands.md`: Jaeman's own projects take no brand; brands are for other people's products.
- `SKILL.md`: language and density are decisions 3 and 4; "done" requires the measure-page run.
- `.jp-table td` vertical padding reads `--row-pad-y`; `.jp-navitem` height reads `--nav-item-height`.
- readme: the project-specific heading offset note is replaced by the Hangul layer.

**Reconciled.** Three copies had drifted: a local working folder (2.2.1 + the Korean readme section), the Claude artifact (2.2.2) and a project's vendored `design-system.css`. 2.2.2's files were brought in and the system now lives in one place, `Jaemani/DesignSystems` → `jaemans-pages/`. The Claude artifacts are views of it; a project's copy is replaced wholesale from it, never edited in place.

## 2.2.2 — 2026-09-27

The package now passes its own check: `node scripts/check.cjs components ui_kits --strict` → 0 errors, 0 warnings (was 9 / 27).

**Fixed**
- Specimen cards used raw `10px` labels in `--text-faint` and bare `1fr` columns — the exact patterns the rules forbid.
- `DocsArticle` swatch used a raw radius.
- Readable text and real controls in `--text-faint`: tag remove button, toast dismiss, docs search-result section label → `--text-muted`.
- **`Dialog` accessibility.** It had Esc only. It now guarantees an accessible name (`aria-labelledby` → title, `aria-describedby` → description), initial focus (`[data-autofocus]` or first focusable), a Tab trap, focus restore to the opener, and body scroll lock. New `dismissible={false}` for confirmations that must not close on Esc/backdrop. The focus effect depends only on `open` / `dismissible` (`onClose` is read through a ref), so an inline `onClose` arrow does not restore-then-steal focus on every parent render. Title/description are now `h2`/`p`.
- `Dialog` had no card; `components/feedback/dialog.card.html` shows it open.

**Changed**
- Every legitimate `--text-faint` use (field icons, select caret, separators, empty-`Figure` label, search placeholder) now carries a `jp-allow faint-text — <reason>` comment. The exemption list in rule 16 is visible at each use site instead of implied.

## 2.2.1 — 2026-09-27

Consistency pass — no API changes.

**Fixed**
- Rules contradicted each other: #8 and "When the rules do not cover it" said to add new layouts to the system immediately; `extending.md` and `new-component.md` said build once, promote on the second use. All four now say the latter.
- Rule #23 still said "no legend, no tooltip" after `ChartLegend` and the readout shipped.
- `new-component.md` said cards have no shadow at rest and hover has no transform; the CSS (and readme) use `--shadow-card`, `--hover-lift` and `--press-scale`. The guide now matches the CSS.
- `extending.md` repeated the new-component and brand guides; it now points to them. Removed the stale "Editorial warning and info are close" note (fixed in 2.2.0).
- readme: 30 → 34 components; token count stated as 236 tokens / 580 scoped values / 13 scopes everywhere (was 576 / 13 / 14 in different places); fonts described as local, not CDN; Jekyll CSS file names.
- Removed `Geist-Variable.ttf` — duplicate of the woff2.
- `Geist-Italic-Variable.woff2` was shipped but never declared, so Console `<em>` rendered a synthesised slant. It now has its `@font-face`.

## 2.2.0 — 2026-09-27

Built for use outside this environment: an agent in another repo should produce work that looks like it was made here.

**Added**
- Charts: `Chart` gains `series` (multi-series), `type="area"`, `type="stacked"`, a hover readout and `format`. New `ChartLegend`, `Donut`, `Scatter`, `Heatmap`. `guidelines/charts.md` — type-by-question table and the shared anatomy (grid, readout, legend, marks) for building chart types that do not exist.
- `scripts/check.cjs` — zero-dependency adherence check for any repo: raw colours / font sizes / radii / shadows / families, foreign icon sets, Tailwind default palette, emoji (errors); `--text-faint` on text, bare `1fr`, wide flex rows without wrap, bare `<img>`, raw durations, third-party chart libraries (warnings). `--strict` fails on warnings. `/* jp-allow <rule> */` suppresses a line.
- `guidelines/new-component.md` — the recipe for something the system does not have: nearest-sibling table, ten nativeness checks, API shape, promotion rule.
- `guidelines/brands.md` + `guidelines/brand-template.css` — when to use which brand, what a brand may and may not override, how to derive a new one.
- `_contrast-sweep.html?brand=&css=` — sweep a project's own brand file.
- `--text-on-danger`, `--neutral-quiet`, `--ease-in-out` (alias).
- Layout classes for shells that used to be inline: `.jp-app-shell`, `.jp-topbar`, `.jp-docs-shell`, `.jp-docs-head`, `.jp-site-head`, `.jp-cs-section`, `.jp-table-wrap`.

**Changed**
- Neutral `Badge` is a filled tint, not an outline — no tone is outlined.
- Nav anchors, breadcrumb links, pill tabs reach `--tap-min` under 720px.
- `--text-2xs` 10→11px and `--text-xs` 11.5→12.5px under 720px.
- Table headers, sidebar counts, tab counts, stat footers, timestamps: `--text-faint` → `--text-muted`.
- Every `1fr` in system CSS is `minmax(0,1fr)`.
- Light · Editorial warm ramp one step darker (`--text-muted` #6E655A, `--text-faint` #8E8578) — was below AA.
- Editorial warning `#E3C558` (was indistinguishable from info).

**Fixed**
- Docs, dashboard and case-study shells overflowed at 390px.
- `Chart` in the dashboard kit was a hand-rolled copy.

## 2.1.0

Brands (`indigo`, `moss`, `plum`, `graphite`), `.light` class alias, Tailwind preset, `tokens.json`, `guidelines/interop.md`, 16 surface archetypes in `guidelines/surfaces/`, icon library and alternates.

## 2.0.0

Console and Editorial modes; dark-first with light; layout primitives (`PageHeader`, `Section`, `Collection`, `Figure`, `EmptyState`, `Pagination`); six templates; accent changed to `#5497B1`.
