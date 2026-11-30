---
name: jaemans-pages-design
description: Use this skill to generate well-branded interfaces and assets for Jaeman's Pages — and for any project that should look like it came from the same hands — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

This is a complete design system: tokens, a portable class layer, React components, templates, and the rules behind them. Work built with it — including things it does not yet contain — should be indistinguishable from work built inside it. That depends on following the workflow below, not on copying code.

## Before you design anything

Read, in order. Do not skip; each one changes what you build.

1. `readme.md` — what the system is, the two modes, the component list, the visual foundations.
2. `guidelines/rules.md` — **hard constraints.** Treat every rule as a lint error.
3. Then, depending on the task:
   - a page → `templates/README.md` (which template), then `guidelines/surfaces/*.html` (16 built screens — the one you need is probably there)
   - something the system lacks → `guidelines/extending.md`, then `guidelines/new-component.md`
   - any chart → `guidelines/charts.md`
   - a product that is not Jaeman's Pages → `guidelines/brands.md`
   - a non-React stack (Vue, Svelte, Astro, Jekyll, plain HTML) → `guidelines/interop.md`. The `.jp-*` classes are the real API.

## Five decisions, made first

1. **Mode.** Console (default) — dashboards, docs, apps, tools. Editorial (`data-mode="editorial"`) — writing, case studies, about pages.
2. **Theme.** Dark is the default and needs nothing. Light is `data-theme="light"` or `class="light"`. Build both; check both.
3. **Language.** Korean page → `<html lang="ko">`; nothing else (see `guidelines/korean.md`).
4. **Density.** `data-density="tight|balanced|airy"` — compare in `guidelines/ko-en-candidates.html`. Personal app default: `balanced`.
5. **Brand.** None for Jaeman's Pages itself and for any project Jaeman builds for himself. Otherwise `data-brand="indigo|moss|plum|graphite"`, or a project-local brand file from `guidelines/brand-template.css`. A brand changes the accent — never surfaces, type, spacing or radius.

## While building

- **Shape before style.** For every block of data, name its shape in `guidelines/data-shapes.md` (one thing's numbers, many things × same numbers, many names, history, per-target status, raw text, long list) and use that table's pattern. Joining values with `·`, `/` or parentheses into a sentence is never the fallback, whatever the page-length or one-scroll constraint.

- Link `styles.css`. Every value is a custom property — never hard-code a colour, size, radius, shadow or duration.
- Compose existing components and classes before writing new ones. When you must write one, find its nearest sibling in the table in `guidelines/new-component.md` and take its values.
- One accent per surface. Borders before shadows. Hover and press are surface steps. Lucide icons at stroke 1.5. No emoji.
- Readable text is `--text-muted` or stronger. `--text-faint` is for hairlines, separators, placeholders and field icons only.
- Under 720px: controls reach `--tap-min`, rows wrap, grids use `minmax(0,1fr)`, the page never scrolls sideways.

## Before calling it done

1. `node <this-skill>/scripts/check.cjs <your-src> --strict` — must be clean, or every remaining line carries a `/* jp-allow <rule> */` with a reason.
2. If you touched colour: `guidelines/_contrast-sweep.html` (add `?brand=…&css=…` for a project brand) — 0 below 4.5:1.
3. If you touched layout: `guidelines/_mobile-audit.html` or check at 390px yourself — no sideways scroll.
4. Walk `guidelines/finishing.md`.
5. Look at it in all four theme × mode combinations you ship.
6. **Prove it visibly.** `node <this-skill>/scripts/measure-page.mjs <url> --out design-shots/after --before design-shots/before` (run the `before` first, before editing). Report the screenshots, every `!!` line, and the pixel change. Under 1% after a visual request = not done. `guidelines/correction.md`.

## Never

- Edit this skill's files from a consuming project. Overrides go in the project (`brand.css`, its own components). Updates replace this folder wholesale — see `CHANGELOG.md`.
- Add a chart library, an icon set, a CSS framework palette or a second tooltip. The system has one of each.
- Invent a colour. If no token fits, you are on the wrong component.

If the user invokes this skill without any other guidance, ask what they want to build, ask a few questions (mode, theme, brand, which surfaces), then act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need. For visual artifacts, copy the assets you need out of this folder and produce static HTML the user can open.
