# Rules

Hard constraints. A design that breaks one of these is wrong, not merely different. `scripts/check.cjs` enforces the mechanical subset (1, 4, 5, 7, 9, 10, part of 16, 23); the rest is on the reader.

## Absolute

1. **No raw colour values.** Never a hex, `rgb()`, or named colour in a component or page. Every colour comes from a semantic token (`--text-secondary`, `--surface-1`, `--accent`). Raw palette scales (`--navy-800`) are for `tokens/semantic.css` only — pages never touch them.
2. **No hard-coded spacing.** Padding, margin and gap come from `--space-*` or a density role (`--card-pad`, `--section-gap`, `--stack`). No `margin: 13px`.
3. **One accent per surface.** Steel-cyan in Console, copper in Editorial. Never both on one screen, never a third hue for decoration. Semantic colours are for state only, and each mode carries its own warm or cool set — never hard-code a success green.
   **The accent is small.** It pairs large primary-white type with small marks: the wordmark period, section indices, a mono eyebrow, one `.jp-em`, the active nav rule, one primary button. In Editorial that is about three kinds of mark per view (`ui_kits/case-study/README.md`). Never fill a card, a callout box or a whole link row with it, and never set a paragraph in it.
4. **No new fonts.** Geist, Newsreader, Geist Mono for Latin; Pretendard and Noto Serif KR for Hangul glyphs only (`tokens/hangul.css`); Noto Sans SC and Noto Serif SC for Hanzi only (`tokens/hanzi.css`). Nothing else, ever.
5. **No emoji.** Not in UI, headings, docs, commit-message examples or empty states.
6. **No gradients, meshes, noise, glows, or decorative illustration.** Depth is surfaces + one hairline + the shadow scale.
7. **No bare `<img>`.** Images go through `Figure`.
8. **No hand-rolled page header, section title, index list, or empty state.** Use `PageHeader`, `Section`, `Collection`, `EmptyState`. A layout none of them provide follows `guidelines/new-component.md`: build it once in the page, promote it on the second use.
9. **No inline SVG icons and no second icon set.** `Icon` only, Lucide, stroke-width 1.5.
10. **No raw radius tokens in a component.** Use a role — `--radius-control`, `--radius-card`, `--radius-field`, `--radius-chip`, `--radius-media`. A component that reaches for `--radius-sm` will not square in Editorial and silently breaks the mode.
11. **No inline `grid-template-columns` on a page region.** Inline styles outrank stylesheet media queries, so an inline grid can never collapse on a phone — the rule you add later silently loses. Use `.jp-hero`, `.jp-split`, `.jp-cols`, `.jp-docs-shell`, or add a class to `layout.css`.
12. **Emphasis is `.jp-em`.** Never write `font-style: italic` or an accent colour inline for display emphasis. One emphasis per page.
13. **No motion beyond the token scale.** No bounce, spring, overshoot, parallax, or scroll-triggered reveal.

## Composition

14. Every page opens with `PageHeader` and sets a width: `prose`, `content` or `full`.
15. Section rhythm is `--section-gap`. Never add a custom margin between sections.
16. Body copy never drops below `--text-secondary`. Anything a reader is meant to read — micro-labels, sidebar group headings, column headers, counts, timestamps, code comments, line numbers, the base period under a stat — uses `--text-muted` or better. `--text-faint` is for **exactly five things**: hairlines, breadcrumb and list separators, input placeholders, decorative field icons and carets, and the label on an unfilled `Figure`. If it is a word or a number the reader parses, it is not faint.
17. Prose is capped at `--measure-prose`. A paragraph running the full width of a dashboard is a bug.
18. Mono marks machine output — identifiers, timestamps, counts, code, key caps. Never a sentence.
19. Uppercase appears in exactly one place: the mono micro-label at `--tracking-label`. Machine strings — filenames, paths, identifiers, hashes, versions — render **verbatim**, never through `text-transform`. A component slot that can hold a path must not uppercase its content.
20. One primary button per view. Everything else is `secondary` or `ghost`.
21. Empty, loading and error states are designed before the happy path is considered done.
22. Loading is `Skeleton`, shaped like the real content. There is no spinner in this system.
23. Charts use `--chart-1` … `--chart-5` in order, one colour per series, no sixth colour — group the tail as "Other". One legend (`ChartLegend`, above the plot, omitted for a single series) and one readout (`.jp-chart-readout`). No chart library. Full rules: `guidelines/charts.md`.
24. Every interactive element is at least `--tap-min` (44px) below 720px. Body text never scales with the viewport; only `--text-3xl` and up.

## Brands

25. A brand is an accent family and nothing else. A `[data-brand]` block that sets a surface, neutral, radius, spacing or type token is wrong — that is a fork.
26. Never hard-code the steel-cyan or copper hex anywhere. Read `--accent` / `--accent-text` / `--accent-emphasis` so the design survives a brand swap.

## Modes

27. Mode is set once, on a container: `data-mode="editorial"` for reading surfaces, nothing for product surfaces. Never mix modes inside one page region.
28. Never override a mode's radius, density or display face locally. If Editorial needs a corner, the answer is no.
29. Both themes must be checked. A design that only works in dark is unfinished.
30. Theme is the user's choice and comes from `assets/theme.js`. Mode is the author's choice and is written into the page. Never let a UI control set the mode.

## Copy

31. Sentence case everywhere except the mono micro-label.
32. Buttons are 1–2 words and name the action. Toast titles are past tense and specific.
33. Errors name the thing and the fix. No "Something went wrong", no "Oops", no exclamation marks.
34. Prefer a number to an adjective.

## Finishing

35. Cards in a row align at every internal row, not just the top. Use subgrid (`.jp-plans` / `.jp-plan`) — never a guessed `min-height`.
36. A missing value renders as `—`. Never an empty gap, never `0` for "unknown".
37. Colour is never the only signal. A status carries a mark and a word.
38. A `Skeleton` occupies the same dimensions as the content it replaces.

`guidelines/finishing.md` is the full checklist.

## Korean

39. A Korean page declares `lang="ko"` on `<html>`. That one attribute is the whole switch; never hand-tune Hangul tracking, leading or size per page.
40. Hangul is never set in mono. Mono is for strings a machine produced — IDs, times, counts, code. `"주기 초과 0"` is sans; `"03:17"` is mono.
41. No Hangul text below 12px in a density candidate, or below 11.5px without one — badges, table headers and sidebar group labels included.
42. Display-sized Hangul or Hanzi (`--text-xl` and up) is `--text-primary`. A dense script set large in `--text-secondary` reads as a block of grey-brown, not as a quieter line; make it quieter with size, not colour. A Chinese page declares `lang="zh-Hans"`, which is its whole switch, as `lang="ko"` is for Korean.

## Data shapes

43. Before writing markup for data, name its shape from the table in `guidelines/data-shapes.md` and use that pattern. A shape the table lacks goes through `new-component.md` — never into a sentence.
44. Never join facts into a sentence with `·`, `/` or parentheses: no `id (라벨: 1837, 24, 5)`, no `X 접수 / Y 접수 / …`, no 136 names in one paragraph. Numbers about one thing are `.jp-kv`; many things with the same numbers are `.jp-subtable`; many names are `.jp-taglist`; history is `.jp-events`.
45. A cell that stacks different facts labels every line (`.jp-cell-stack`). Unlabeled `10 / 국내 / 3` is wrong.
46. Folding is `.jp-disclosure` only — title, count and a one-line summary visible when closed. Never a hand-typed ▶ or ▼.
47. A long page is allowed; an unbounded section is not. A section's head states its answer first, problem rows come before healthy ones, and anything taller than a screen scrolls inside `.jp-budget`.
48. Raw exception text, log lines and request IDs live in `.jp-raw`, folded — never inside a Korean sentence.

## Done means visible

49. A visual request is done when the rendered page changed, not when the code did. Run `scripts/measure-page.mjs` before and after; under 1% pixels changed means nothing a person can see changed, and every `!!` line in its data-shapes block is either fixed or has a written reason. `guidelines/correction.md` has the full protocol.

## When the rules do not cover it

`guidelines/new-component.md` — check it is really new, take the nearest sibling's values, build it once in the page, promote it on the second use.
