# Jaeman's Pages — Design System

A design system for **Jaeman's Pages**: the personal site, writing and internal dashboards of a full-stack and design engineer. One set of tokens, two modes — a compact product mode and a comfortable editorial mode — in dark (default) and light.

The brief, in the user's words: *modern with presence, not loud; restrained, elegant; every element meaning something; a calm, well-tuned palette.* The dark background is a deep, blue-cast navy (`#0E1621`) — never pure black.

## Sources

No codebase, Figma file or existing brand assets were supplied. The system was designed from a written brief plus three candidate directions reviewed in chat:

| Source | Status |
| --- | --- |
| Written brief (chat) | The only ground truth. Bright + dark, deep-navy background, restrained/elegant. |
| Direction exploration | Three candidates were built and reviewed; the user kept two — "Signal" for product surfaces (→ **Console mode**) and "Atelier" for content surfaces (→ **Editorial mode**, after a contrast pass) |
| Accent study | Six treatments were compared; the user selected **#5497B1** over the original teal, and later a golden **#E3C558** for Editorial warning |
| Index-pattern study | Four collection pages were assigned patterns: Projects → plates, Notes → ledger, Lab → deck, Archives → ledger |

Those exploration files have been deleted now that the decisions are encoded in the tokens; this table is the record.

Nothing here is reverse-engineered from another company's product. If a real repo or Figma file exists, attach it and this system should be reconciled against it.

## The two modes

Both modes share one token file, one component library and one navy spine. They differ only in what the tokens resolve to.

| | **Console** (default) | **Editorial** (`data-mode="editorial"`) |
| --- | --- | --- |
| For | Dashboards, docs, app screens | Writing, case studies, about pages |
| Display face | Geist Medium, −3.5% tracking | Newsreader Medium, −1.2% |
| Accent | Steel-cyan `#5497B1` | Copper `#C98748` |
| Text on dark | Cool `#E9EEF3` | Warm `#FAF6F0` |
| Density | Compact — 34px controls, 20px card pad | Comfortable — 40px controls, 24px pad |
| Corners | 6px controls / 8px cards | Square, everywhere |
| Elevation | Soft two-part shadows | None — rules only |

Switch with two attributes, on `<html>` or on any container: `data-theme="light|dark"` and `data-mode="editorial"`.

---

## Browsing the system

`index.html` is a viewer for everything here — colours, type, spacing, components, icons, surfaces, UI kits, templates, guides and fonts — with a dark/light and console/editorial switch that reaches every preview.

```
node scripts/build-catalog.mjs     # after adding a card, doc, template or font
node scripts/build-tokens.mjs      # after editing tokens/*.css or bumping CHANGELOG (--check to verify tokens.json)
npx serve .                        # or: python3 -m http.server — then open /index.html
```

Opening `index.html` by double-click does not work: the browser will not let it read `catalog.json`. For a copy that needs no network (hosting where CDNs are blocked, or offline), `node scripts/build-site.mjs` writes `site/` with every CDN script pointed at `vendor/` — the same bytes, so the pages' integrity hashes still match.

---

# Content fundamentals

**Voice: an engineer writing to peers.** Plain, specific, unhurried. The reader is assumed competent; nothing is explained twice and nothing is sold.

- **Person.** Product UI is impersonal — "Deployments wait for a reviewer", not "You'll need to wait". Writing and case studies use **I/we** and address the reader as **you**. Marketing "we" never appears in the product.
- **Casing.** Sentence case everywhere — buttons, headings, table headers, menu items. The single exception is the mono micro-label (`SERVICES`, `ON THIS PAGE`), which is uppercase with +0.16em tracking. Never Title Case A Whole Sentence.
- **Length.** Buttons are 1–2 words ("Deploy", "Save changes"). Toast titles are past tense and specific ("Deployed to production" — not "Success!"). Descriptions are one sentence stating the consequence.
- **Numbers carry the tone.** Prefer "38s", "4.2M requests", "p95 84ms" over adjectives like "fast" or "powerful". If a claim can be a number, it is a number.
- **Errors name the thing and the fix.** "3 type errors in src/api" — not "Something went wrong".
- **No emoji. Anywhere.** Not in UI, not in headings, not in docs. State is carried by a `Badge` and an icon.
- **No exclamation marks**, no "Oops", no "Let's get started", no "🚀 Ship faster". Empty states say what is missing and what to do: *"This screen is intentionally left blank."*
- **Editorial headlines** can carry one idea and one italic word — "Latency is a *design* material." Decks and case studies get an em-dash-free lede of about 20 words.
- **Punctuation.** Middle dot `·` separates metadata (`edge-cache · 38s · icn1`). Minus signs in deltas are real minus signs (`−9%`). Ranges use en dashes.

Examples, as shipped in the kits:

> **Deploy edge-cache to production?**
> Promotes build #482 (a3f19c2) from preview. Traffic shifts over 30 seconds; the previous build stays available for rollback.

> **Rotate keys first** — existing tokens stop working the moment the domain moves.

---

# Visual foundations

**Colour.** One navy spine (`--navy-1000 … --navy-600`), blue-cast at every step, so no surface ever reads as neutral grey. Text is a four-step ramp (primary / secondary / muted / faint); body copy never drops below `--text-secondary`. Exactly one accent is live per surface — steel-cyan in Console, copper in Editorial — and it is used like an indicator light: one primary button, links, active nav, one chart series. Semantic colours (`success` / `warning` / `danger`) are deliberately desaturated; they signal, they don't shout. Light mode is a cool porcelain (`#F4F7F9`) in Console and warm paper (`#FBF8F3`) in Editorial — never pure white behind cards.

**Type.** Three families, no more: **Geist** (UI + Console display), **Newsreader** (Editorial display), **Geist Mono** (labels, numbers, identifiers, code). Hangul has its own pair: **Pretendard**, plus **Noto Serif KR** for serif headings. They draw Hangul glyphs only and never replace a Latin face. Display sizes tighten to −3.5% tracking; labels open to +0.16em. Weights are 300/400/500/600 — 500 does the work, 600 is only for micro-labels, and 300 is only ever used above 40px in Console. Mono is never used for sentences; it marks anything a machine produced.

**Spacing & layout.** A 4px grid with 2/6/10 half-steps for dense chrome. Inside a component, gaps step by 4; between components, by 8; between sections, by 24 (Console) or 40 (Editorial). Sidebar is 236px, content maxes at 1200px, prose at 68ch (Console) / 60ch (Editorial). Dashboard chrome — sidebar, top bar, toast stack — is fixed; the content column scrolls under it.

**Backgrounds.** Flat colour. No gradients, no mesh, no noise, no hero photography behind text, no repeating pattern. Depth comes from three surface levels plus a hairline. The one blur in the system is the sticky header: `color-mix(in srgb, var(--canvas) 88%, transparent)` + `backdrop-filter: blur(10px)`, and the modal scrim at 3px. Transparency is otherwise reserved for borders (alpha over surface, never a solid hex) and quiet accent tints at 8–14%.

**Borders & rules.** Always 1px. Three alphas: `--border-subtle` (7%) for card edges and table rules, `--border` (11%) for controls, `--border-strong` (18%) for hover and toggle tracks. Emphasis comes from colour, never from thickness.

**Corners.** Crisp, not soft: 3/5/6/8/12/16 and a pill. Controls 6px, cards 8px, chips 3px. Editorial sets every radius role to 0 — the same components render square with no override.

**Cards.** Surface-1 fill, 1px subtle border, 8px radius, `--shadow-1` at rest (a 1px contact shadow only). Raised surfaces in dark mode add `--shadow-lip`, a 5% inset top highlight that reads as a lit edge. Interactive cards lift 1px and brighten their border on hover. Editorial cards have no shadow and no radius at all.

**Elevation.** Two-part shadows — a 1px contact edge plus a wide soft ambient — at four steps: card / hover-popover / dropdown-toast / modal. Never a single blurry drop shadow, never a coloured glow.

**Animation.** Everything decelerates: `--ease-out` (`cubic-bezier(.22,1,.36,1)`) for panels, `--ease-standard` for colour. 120ms for hover and focus, 180ms for panels, 280ms for route changes. No bounce, no overshoot, no spring, no parallax, no scroll-triggered reveals. Panels fade and rise 6px. All of it collapses to 0ms under `prefers-reduced-motion`.

**Hover / press / focus.** Hover lightens (`--accent-hover`, or surface-1 → surface-2) and cards lift 1px; press darkens (`--accent-active`) and scales to 98.5%; focus draws a 1px accent border plus a 3px `--focus-ring` halo (2px outline for links). Disabled drops to 42% opacity and never changes colour.

**Imagery.** Cool, unsaturated, architectural — product screenshots, terminals, structural photography. No warm-orange stock photography, no illustrated blobs, no 3D renders, no AI-glow. Images are square-cornered in Editorial, 8px in Console, and always sit flush to the text measure. **No imagery ships with this system**: kits use labelled `Figure` placeholders that you replace with real work.

---

# Iconography

**Lucide, at stroke-width 1.5, sizes 14 / 16 / 18-20.** No source files were provided, so Lucide is a flagged substitution — it is the closest match to the system's hairline geometry. It loads from CDN:

```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
```

- Use the `Icon` component (`<Icon name="git-branch" size={15} />`) — never inline SVG paths, never a second icon set, never an icon font.
- Icons inherit `currentColor`; colour them by setting `color` on the **parent**. `lucide.createIcons()` *replaces* each `<i data-lucide>` with an `<svg>`, so a selector written against the `<i>` matches nothing once the script runs — style the container, never the placeholder. They are `aria-hidden` and always paired with a label or a tooltip.
- 14px inside buttons and dense chrome, 16px default, 18–20px in empty states.
- **Optically wide glyphs are scaled down 12%**, not resized — `link-2`, `link-2-off`, `unlink-2`, `menu`, `ellipsis`, `arrow-up-down`, `arrow-down-wide-narrow`. They are drawn edge to edge horizontally while the rest of the set sits in a squarer envelope, so at an equal box they read a size larger. The rule lives in `components.css` and targets Lucide's generated `.lucide-<name>` class, so it applies everywhere without per-use markup.
- **The curated set is 135 glyphs in 8 groups** — one card per group under `guidelines/icons/`, each showing the glyph with its copy-ready Lucide name: navigation (16), actions (25), status (14), resources (18), code & git (16), data (18), people (12), system (16). Lucide has far more; reaching outside the curated set is allowed, but reaching for a *second glyph for a verb the set already covers* is not — one verb, one icon, product-wide.
- **No emoji as iconography**, ever. Unicode is used only for the middle dot `·`, the minus sign `−`, arrows in prose, and key caps (⌘ ⇧ ↵) inside `Kbd`.
- **No logo mark exists.** The brand renders as type: `Jaeman.Pages` in Geist Medium (Console) or *Jaeman's Pages* in Newsreader (Editorial), with an accent-coloured period as the only ornament. A bordered `J` square is permitted for avatars and favicons. See `guidelines/brand-wordmark.html`. If a real mark exists, drop the SVG into `assets/` and replace the lockup — do not let anyone draw one from memory.

---

# Components

34 primitives, grouped by concern. Every one reads tokens; none holds a hard-coded value. Import from the compiled bundle (`window.<Namespace>`), or copy the `.jsx` files directly.

- **`components/core/`** — `Button`, `IconButton`, `Icon`, `Badge`, `Tag`, `Card`, `Kbd`
- **`components/forms/`** — `Field`, `Input`, `Select`, `Checkbox`, `Radio`, `Switch`
- **`components/feedback/`** — `Dialog`, `Toast`, `Tooltip`, `Callout`, `Skeleton`
- **`components/navigation/`** — `Tabs`, `Breadcrumb`, `SideNav`
- **`components/data/`** — `Table`, `StatCard`, `Chart`, `ChartLegend`, `Donut`, `Scatter`, `Heatmap`
- **`components/layout/`** — `PageHeader`, `Section`, `Collection`, `Figure`, `EmptyState`, `Pagination`

Each directory holds `<Name>.jsx`, `<Name>.d.ts` (props contract) and `<Name>.prompt.md` (what & when, with a usage example), plus one card HTML showing the states.

**Data and loading.** `Chart` is the system's only chart — flat SVG, one `--chart-N` colour per series, no legend or tooltip chrome, and the five chart colours are remapped warm in Editorial so the same markup stays on-brand in a blog post. `Skeleton` is the only loading state; there is no spinner anywhere in the system.

**The layout tier** is what keeps unrelated pages looking related. `PageHeader` owns the eyebrow / title / lede / meta rhythm, `Section` owns the gap between blocks, `Collection` owns every index page in one of three layouts, `Figure` owns every image, `EmptyState` owns the zero case and `Pagination` owns the footer. A page built from these six cannot drift from the rest of the system, which is the point — new pages get consistency by construction rather than by discipline.

**Intentional additions** beyond the standard primitive set, each earned by a surface in this system: `Icon` (wrapper that enforces one icon set and one stroke weight), `Field` (keeps label/hint/error distances consistent), `Callout` (docs need an inline note that is not a toast), `Table` and `StatCard` (the dashboard is a core surface), `Breadcrumb` and `SideNav` (both Console kits need them), `Kbd` (the command palette and docs reference shortcuts), and the six layout primitives above (every surface needs them; without them each page reinvents its own header and rhythm).

**Styling model.** Interaction states (hover, focus, press, disabled) live in `components/components.css`, which ships inside `styles.css`. Components apply classes and `data-*` variants — so a consumer who links the stylesheet gets correct behaviour even when rebuilding a component in another framework.

---

# UI kits

| Kit | Mode | What it recreates |
| --- | --- | --- |
| `ui_kits/console-dashboard/` | Console, dark→light | Deployment console: overview with stats/chart/table, services with filters, settings with every form control. Live nav, theme toggle, ⌘K palette, dialog → toast. |
| `ui_kits/docs/` | Console | Three-column documentation: sticky blurred header, grouped nav, article with code tabs, token table, callouts, TOC, `/` search. |
| `ui_kits/case-study/` | Editorial | Project write-up: serif hero, meta band, numbered sections, pull quote, results band, prev/next, site footer. |
| `ui_kits/site/` | Editorial | The four index pages — Projects (plates grid), Notes (ledger), Lab (stacked deck), Archives (dense ledger). |
| `integrations/jekyll/` | Editorial | Ready-to-copy Jekyll layouts, includes and `ledger.css` / `post.css` for the github.io blog, plus `preview.html` showing them rendered. |

Each kit has its own `README.md` describing the screens and the rules it demonstrates. All four have been run and verified against the compiled bundle. `ui_kits/site/` is built entirely from the layout tier — it is the reference for how a new page should be assembled.

---

# Index

| Path | What it is |
| --- | --- |
| `styles.css` | The one file consumers link. `@import` list only. |
| `tokens/fonts.css` | Local variable `@font-face` for Geist, Geist Mono, Newsreader (`assets/fonts/`), with a Google Fonts import as network backup |
| `tokens/palette.css` | Raw scales — navy, slate, steel, copper, warm, semantic hues |
| `tokens/semantic.css` | The aliases components use, per theme and mode |
| `tokens/typography.css` | Families, size ramp, tracking, weights, measures |
| `tokens/hanzi.css` | Hanzi layer — Noto Sans/Serif SC, the Korean script values, under `lang="zh"` |
| `tokens/hangul.css` | Hangul layer — Pretendard for Hangul glyphs, Korean ramp floor, tracking, leading, labels (fires only under `lang="ko"`) |
| `tokens/density.css` | `data-density` candidates — tight / balanced / airy, type ramp and spacing together |
| `tokens/spacing.css` | Space scale + density roles |
| `tokens/radius.css` · `elevation.css` · `motion.css` | Corners, shadows, easing/duration |
| `tokens/base.css` | Reset, document defaults, `.jp-prose`, `.jp-label` |
| `components/components.css` | Component classes and interaction states |
| `components/layout.css` | Page, header, section, collection, figure, empty and pagination classes |
| `components/<group>/` | 34 primitives — `.jsx`, `.d.ts`, `.prompt.md`, one card HTML per group |
| `guidelines/*.html` | Specimen cards (Colors, Type, Spacing, Brand, Layout) |
| `guidelines/surfaces/` | **Sixteen built surface archetypes** — analytics, logs, CRUD, status, auth, API ref, settings, onboarding, palette, diff, feed, board, changelog, pricing, repo, billing |
| `guidelines/charts.md` | **Chart rules** — which type answers which question, the shared anatomy, how to build a type that is not here |
| `guidelines/new-component.md` | **Building something the system lacks** — nearest-sibling table, ten nativeness checks, API shape |
| `guidelines/brands.md` · `brand-template.css` | Which brand for which product, what a brand may override, how to make one |
| `scripts/check.cjs` | Zero-dependency adherence check for any repo — `node scripts/check.cjs src --strict` |
| `scripts/build-tokens.mjs` | Regenerates `tokens.json` from `tokens/*.css`; version comes from the top ` **Looks at the rendered page** — screenshots (dark, light, 390px), smallest Hangul, Hangul set in mono, fonts that actually drew glyphs, pixel change vs a previous run |
| `guidelines/korean.md` | Korean + English typography — measured values and the three rules |
| `guidelines/correction.md` | **How to ask for a correction and when it is done** |
| `guidelines/data-shapes.md` | **The adoption gate** — which shape of data takes which pattern; what is never adopted (facts joined into sentences, unlabeled stacks, hand-typed ▶) |
| `guidelines/data-shapes.html` | Each never-adopted shape next to the pattern that replaces it, on sample data |
| `components/data-shapes.css` | `.jp-disclosure`, `.jp-kv`, `.jp-subtable`, `.jp-id`, `.jp-cell-stack`, `.jp-taglist`, `.jp-events`, `.jp-raw`, `.jp-budget` |
| `guidelines/ko-en-candidates.html` | Density × language × theme × brand bench on a sample console screen |
| `CHANGELOG.md` | Versions and how to update an external copy |
| `guidelines/interop.md` | **Using this outside React** — the class layer, Tailwind preset, theme strategies, other stacks |
| `guidelines/finishing.md` | **The finishing checklist.** What breaks when real content arrives — read before calling a screen done |
| `guidelines/extending.md` | **How to build a page the templates do not cover.** Four decisions, and when to add to the system |
| `guidelines/rules.md` | **The hard rules.** 49 constraints a design must not break — read this first |
| `templates/<slug>/` | Six page templates (dashboard, docs, index, article, landing, status) |
| `assets/theme.js` | Theme boot — saved choice → system preference → dark, no flash |
| `tokens.json` | Machine-readable token export, scoped — for Figma, React Native, or any non-CSS consumer |
| `integrations/tailwind/` | Tailwind preset mapping every token onto the Tailwind theme |
| `ui_kits/<product>/` | Three interactive kits + per-kit READMEs |
| `integrations/jekyll/` | Jekyll layouts + `assets/css/ledger.css` · `post.css` + migration notes off jekyll-theme-chirpy |
| `thumbnail.html` | Project tile |
| `index.html` · `catalog.json` | The viewer and the list it reads (`scripts/build-catalog.mjs`) |
| `vendor/` | React 18.3.1, Babel standalone 7.29.0, Lucide — the exact files the pages load from unpkg, for `scripts/build-site.mjs` |
| `SKILL.md` | Agent Skill wrapper for use in Claude Code |

# Templates

`templates/<slug>/` holds six ready page starts. A consuming project copies a folder, points `ds-base.js` at this system and edits content.

| Template | Mode | Use for |
| --- | --- | --- |
| `dashboard-page/` | Console | App screens — sidebar, top bar, stats, table, empty state |
| `docs-page/` | Console | Documentation — nav, prose, callouts, on-this-page |
| `index-page/` | Editorial | Any collection — `layout` tweak switches plates / ledger / deck |
| `article/` | Editorial | Long-form writing |
| `landing-page/` | Editorial | Homepage — hero, selected work, recent writing, availability |
| `status-page/` | Either | 404, 500, offline |

See `templates/README.md` for which to pick.

## Index-page patterns

Three patterns cover every collection page; they are not interchangeable decoration, each fits a different shape of content.

| Page | Pattern | Why |
| --- | --- | --- |
| Projects | **Plates** — 2-up grid, 4:3 imagery | Work is visual; the image sells it |
| Notes | **Ledger** — year-grouped rows, mono date / kind / read time | Many entries, scanned not browsed |
| Lab | **Deck** — stacked cards, top one open | Few items with stories; the stack says "unfinished on purpose" |
| Archives | **Ledger**, denser, no read time | Same scanning job, lower stakes |

## Three layers, and which of them travel

The React components are the convenience layer, not the system.

| Layer | What | Works in |
| --- | --- | --- |
| Tokens | `styles.css` — 240 tokens, 679 scoped values across 23 scopes, plus `tokens.json` | Anything |
| Classes | `.jp-btn`, `.jp-card`, `.jp-plans`, `.jp-pagehead`, … | Any stack that loads CSS |
| Components | `<Button>`, `<Collection>`, `<Chart>` | React only |

**The class layer is the real API.** Every component here is a thin wrapper emitting one class plus `data-*` variants — nothing is implemented in JS that a class and an attribute cannot express, so a Svelte page and a React page render byte-identical DOM. Theme switching supports both `[data-theme="light"]` and `.light`, so Tailwind's `darkMode:'class'`, `next-themes` and the attribute strategy are all first-class. See `guidelines/interop.md`.

## Brands — using this system on a project that is not Jaeman's Pages

The identity of this system is **not** the navy. The navy, the neutrals, the spacing, the radii, the type scale and every layout class are **structure** — they carry to any project. The identity is one accent family, about fifteen tokens.

```html
<html data-theme="dark" data-brand="indigo">
```

| Brand | When |
| --- | --- |
| *(default)* | Steel-cyan. Jaeman's Pages itself. |
| `indigo` | Product-neutral. The safest choice for an unfamiliar product. |
| `moss` | Quiet green. Tools and content. |
| `plum` | Muted violet. Distinct without being loud. |
| `graphite` | No hue at all — interactive is neutral, colour is left entirely to state. Correct when the product's brand lives elsewhere and the UI must not compete. |

Composes with `data-theme` and `data-mode`. **No brand overrides a surface, a neutral, a radius or a spacing value** — if a brand needs that, it is a fork, not a brand. Adding one is copying a block in `tokens/brands.css` and changing six hue values; check `--accent-text` against `--canvas` at 4.5:1 and `--text-on-accent` against `--accent` at 4.5:1, and nothing else needs review.

`guidelines/brands.html` shows the same panel under all five, dark and light.

## Emphasis

The brand has exactly one decorative gesture: a short phrase set apart inside a display line. Write it as `<em class="jp-em">` and never inline the styling — the class resolves per mode.

| | Editorial | Console |
| --- | --- | --- |
| Style | italic serif | upright grotesque |
| Colour | `--accent-emphasis` (copper) | `--accent-emphasis` (steel-cyan) |

One per page. Two emphases in one view cancel each other out.

Serif display drops to weight 400 on dark and returns to 500 on light — dark backgrounds fatten serif strokes, and matching the number would not match the appearance.

## Responsive

Four breakpoints, in `tokens/breakpoints.css`. Media queries cannot read custom properties, so the numbers are written literally in CSS and the tokens exist as documentation — never invent a fifth.

| Token | Width | What changes |
| --- | --- | --- |
| `--bp-sm` | 480px | Phone |
| `--bp-md` | 720px | Sidebars collapse to `.jp-mobilebar`, page padding drops to 20px, tap targets hit 44px, table type steps down |
| `--bp-lg` | 1024px | Three-column docs become two |
| `--bp-xl` | 1280px | Full desktop |

**Columns are never inline.** `.jp-hero`, `.jp-split` (`narrow`/`wide`), `.jp-cols` (2/3/4) and `.jp-docs-shell` declare their grids in `layout.css` and collapse at 1024px and 720px. An inline `grid-template-columns` outranks a media query, so a page that sets columns inline can never become one column on a phone — that trap is why these classes exist.

**Type has a floor on small screens.** Under 720px `--text-2xs` goes 10 → 11px and `--text-xs` 11.5 → 12.5px. Ten-pixel micro-labels read at desk distance and not at phone distance, and micro-labels are where the system puts metadata a reader actually needs.

Two harnesses live in `guidelines/` and are worth running after any layout change: `_contrast-sweep.html` measures every text token against every surface it can sit on across all 12 theme × mode × brand combinations (624 checks), and `_mobile-audit.html` loads every kit, template and integration at 390px and reports sideways scroll, elements past the edge, tap targets and type size. All seven pages currently measure clean on all four axes: no sideways scroll, nothing past the edge, no text below the 11px floor, no control below `--tap-min`.

Display sizes `--text-3xl` … `--text-6xl` are `clamp()` — a phone gets a proportionate headline, not a shrunken desktop one. **Body text never scales**; 16px is 16px everywhere. `--tap-min` (44px) is a floor for every interactive element below 720px, enforced in `components.css` rather than per page.

## Theming

`assets/theme.js` resolves the theme in one order: **saved choice → system preference → dark**. Load it synchronously in `<head>`, before any stylesheet, or the page flashes the wrong theme.

```html
<script src="/assets/theme.js"></script>
```

It exposes `jpTheme.get() / .set(t) / .toggle() / .clear()` and fires `jp:themechange` on `<html>`. `clear()` forgets the manual choice and follows the OS again. It does **not** touch `data-mode` — mode is a per-page authoring decision, not a user preference.

## Fonts

Three families for Latin, plus one for Hangul — all **variable**, so one file per family covers the whole weight range.

| Family | File | Axes | Used for |
| --- | --- | --- | --- |
| Geist | `Geist-Variable.ttf` | `wght` 100–900 | Body, UI, Console display |
| Geist Mono | `GeistMono-Variable.ttf` | `wght` 100–900 | Micro-labels, data, code |
| Newsreader | `Newsreader-Variable.ttf` | `opsz`, `wght` | Editorial display |
| Newsreader Italic | `Newsreader-Italic-Variable.ttf` | `opsz`, `wght` | `.jp-em` emphasis |
| Pretendard | `PretendardVariable.woff2` | `wght` 45–920 | **Hangul only** (`unicode-range`) — Latin stays Geist |
| Noto Serif KR | Google Fonts, sliced | `wght` | Hangul in Editorial display |
| Noto Sans SC · Noto Serif SC | Google Fonts, sliced | `wght` | **Hanzi only** under `lang="zh"` (`tokens/hanzi.css`) |

Newsreader carries an **optical-size axis**: glyphs thin and tighten as the size grows. `html { font-optical-sizing: auto }` drives it, which is why the serif holds at 52px and still reads at 16px without a second file. Geist italic is deliberately absent — Console emphasis is upright, and italic belongs to the serif only.

The Google Fonts `@import` stays at the top of `tokens/fonts.css` as a **network backup**: a project that copies the CSS without `assets/fonts/` still resolves the faces. The local `@font-face` rules are declared after it and win wherever both match.

### Korean and mixed Korean–English pages

Set `<html lang="ko">` and nothing else. `tokens/hangul.css` then adds Pretendard for Hangul glyphs (its Latin x-height 0.530 and cap height 0.707 match Geist's 0.530 / 0.710, so the scripts share one baseline with no size-adjust), raises the small end of the ramp to 11.5 / 12.5px, loosens display tracking to −1.5%, opens leading, sets labels in sans (a mono stack gives Korean words 0.6em spaces), turns off uppercase and breaks lines at word boundaries. English pages are untouched. The full table and the reasons: `guidelines/korean.md`.

Before this layer, Hangul fell to whatever the OS had, so a serif heading could draw its Hangul in a platform Myeongjo that sits a few px off the Latin. With Noto Serif KR declared for serif Hangul, a project-level offset for that should be removed, not copied.

## Density candidates

`data-density="tight|balanced|airy"` on `<html>` sets the type ramp **and** the spacing roles together, so size and air never drift apart. No attribute keeps the original Console values. Compare them on real content in `guidelines/ko-en-candidates.html` (switch language, theme, brand and the Hangul layer in place). Recommended for a personal app: `balanced`; an ops screen scanned for anomalies: `tight`; a screen read more than scanned: `airy`.

## Data shapes — the adoption gate

Tokens decide how things look; they do not stop an agent from flattening a table into a sentence. `guidelines/data-shapes.md` names ten shapes of data and the one pattern each may take, and lists what is never adopted — values joined with `·`, `/` or parentheses, unlabeled stacked numbers, 136 names in one paragraph, hand-typed ▶ folds, unbounded sections. A one-scroll page or eight tabs is a constraint to design within, not a reason to flatten. `components/data-shapes.css` provides the patterns; `measure-page.mjs` flags the flattened ones.

## Correcting a screen

Corrections will keep happening; the point is never to make the same one twice. `guidelines/correction.md` gives the five-line request format, the vocabulary that turns a feeling ("답답하다") into a place to fix, the three layers (page → project → system) and the done-criteria: `node scripts/measure-page.mjs <url> --before <dir>` must show the change in pixels, not just in code.

## Known gaps & substitutions

**Fonts are TTF, not WOFF2.** The four variable files in `assets/fonts/` are what the foundries ship, and they are roughly 2–4× the size of the equivalent WOFF2 (about 1.4 MB total). `unicode-range` limits them to Latin and the punctuation the UI uses, and `font-display: swap` keeps first paint immediate, but running them through a WOFF2 converter and swapping the `url()` / `format()` in `tokens/fonts.css` would cut the transfer substantially. Nothing else would change.

**All imagery is placeholder, deliberately.** Every `Figure` renders a labelled frame saying what belongs there. A design system should ship the frame and the caption measure, not someone's screenshots — consuming projects supply their own. This is the intended shipping state, not an omission.

- **Icons are Lucide via CDN** — a flagged substitution, since no icon source existed.
- **No logo, no photography, no illustration.** Nothing was invented to fill the gap; see the wordmark rules above.
- **Korean serif loads from Google Fonts.** Noto Serif KR is ~6 MB as files, so it is fetched sliced from Google Fonts only when a page sets serif Hangul. Offline, serif Hangul falls back to the OS serif.
