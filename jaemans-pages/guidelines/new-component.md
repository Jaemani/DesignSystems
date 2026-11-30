# Building something the system does not have

The goal is that a component built in another repo is indistinguishable from one built here. That comes from copying *decisions*, not code. Work through this in order.

## 0 · Is it really new?

Check, in this order, and stop at the first hit:

1. `readme.md` → Components list. 34 exist.
2. `guidelines/surfaces/*.html` — 16 built screens. Most "new" patterns are in one of them.
3. The `.jp-*` classes in `components/components.css` and `components/layout.css` — several patterns (setting rows, plans, split, hero, cols) exist only as classes. The stepper exists only as markup in `guidelines/surfaces/app-and-content.html`.
4. `guidelines/extending.md` — the four composition decisions.

If it is a *composition* of existing parts, it is not a new component. Build it in the page.

## 1 · Name its job in one sentence

Write the first line of its `.prompt.md` before any code: "*What it is* — *when you reach for it*." If the sentence needs "or", it is two components.

## 2 · Find its nearest sibling and copy the decisions

Every new thing has a nearest existing one. Take its values; do not invent new ones.

| Building | Nearest sibling | Take from it |
| --- | --- | --- |
| Any container | `Card` | surface-1, `--border-subtle`, `--radius-card`, `--card-pad`, `--shadow-card` (contact shadow only) |
| Anything floating (popover, menu, readout) | `Tooltip`, `.jp-chart-readout` | surface-3, `--shadow-2`, `--radius-chip` or `--radius-control` |
| Anything modal | `Dialog` | `--overlay`, `--shadow-3`, `--radius-card`, Esc closes, focus trapped |
| Any clickable row | `.jp-navitem`, `SideNav` | 32px desktop / `--tap-min` mobile, surface-2 hover, accent-quiet selected |
| Any small label | `Badge`, `Tag` | label face, `--text-2xs`, `--radius-chip`, filled `-quiet`, **never outlined** |
| Any input-like control | `Input`, `Select` | `--canvas-inset` fill, `--radius-field`, 32px, focus = `--focus-ring` |
| Any number | `StatCard` | mono, tabular-nums, delta in semantic text colour with a word |
| Any chart | `Chart` | see `guidelines/charts.md` — grid, readout, legend are shared |
| Any list page | `Collection` | one of plates / ledger / deck |
| Any empty or loading state | `EmptyState`, `Skeleton` | one icon at 20px, one sentence, one action |

## 3 · The ten checks that make it look native

1. **Every value is a token.** Colour, size, space, radius, shadow, duration, easing. If the token does not exist, you are probably on the wrong sibling (step 2).
2. **One accent per surface.** Your component uses accent for *one* thing — selected, primary action, or focus — never decoration.
3. **Borders before shadows.** At rest, separation is a 1px `--border-subtle` plus at most `--shadow-card`. `--shadow-2` / `-3` are for things that float, or an interactive card while hovered.
4. **Hover and press use the state tokens and nothing else.** Hover: a surface step (`surface-1 → surface-2`) or `--accent-hover`; an interactive card also lifts `--hover-lift`. Press: `--accent-active` and `scale(var(--press-scale))`. No glow, no new colour, no other transform.
5. **Motion:** `--duration-fast` + `--ease-out` for state; `--duration-base` for entering. Nothing bounces. Respect `prefers-reduced-motion`.
6. **Type:** body face for content, label face (uppercase, tracked, `--text-2xs`) for metadata, mono for anything a machine produced — IDs, numbers, paths, times.
7. **Text contrast:** readable text is `--text-muted` or stronger. `--text-faint` is for hairlines, separators, placeholders, field icons only.
8. **Icons:** Lucide, stroke 1.5, 14/16/18px. Check `guidelines/icons/alternates.html` before picking a glyph for a verb.
9. **Both modes, both themes.** Look at it in Console dark, Console light, Editorial dark, Editorial light. If it only works in one, a value is hard-coded.
10. **Phone.** Under 720px: controls reach `--tap-min`, rows wrap (`flex-wrap`), grids use `minmax(0,1fr)`, nothing wider than the viewport scrolls the page.

## 4 · Give it the system's API shape

- A class `.jp-<name>`, variants as `data-*` attributes (`data-variant`, `data-size`, `data-tone`, `data-state`) — not modifier classes.
- If it is React: `export function Name(props)` that emits that class. Props: `variant`, `size`, `tone` using the **same value names** as existing components (`primary / secondary / ghost`, `sm / md`, `neutral / success / warning / danger / info`).
- The CSS goes in the project's own stylesheet, after `styles.css`. Never edit the system's files in a consuming project — they are replaced on update.

## 5 · Verify

```
node <ds>/scripts/check.cjs src --strict
```

Then open `<ds>/guidelines/_contrast-sweep.html` and `_mobile-audit.html` if you touched colour or layout.

## 6 · Promote after the second use

When the same component appears in two projects, bring it back into this system: `components/<group>/Name.{jsx,d.ts,prompt.md}`, add it to the group's card, list it in `readme.md`, and note it in `CHANGELOG.md`.
