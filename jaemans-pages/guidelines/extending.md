# Extending the system

The six templates are not the system. They are six assemblies of the same six parts. When you need a page that is not one of them — pricing, login, a create form, a search result, an onboarding step — you are not missing a template. You are one composition away.

## Any page, in four decisions

**1 · Width.** `prose` (680px) if the page is read. `content` (1200px) if the page is scanned. `full` only for a table or canvas that genuinely needs the viewport.

**2 · Header.** `PageHeader` with an eyebrow, a title, and a lede if the title needs a sentence. `divider` on product surfaces, off on editorial ones. This is not optional — the eyebrow/title/lede rhythm is most of what makes two unrelated pages look related.

**3 · Body.** Every page body is one of five shapes. Pick one; do not blend two.

| The page is mostly… | Use |
| --- | --- |
| linked entries | `Collection` — ledger, plates or deck |
| rows of data | `Table` inside a `Card` |
| prose | `.jp-prose` at `--measure-prose` |
| inputs | `.jp-setting-row` per field, grouped in `Section`s |
| numbers | `.jp-cols` of `StatCard`, then a `Chart` |

**4 · States.** `EmptyState` for zero, `Skeleton` for loading, `status-page` for the failure. A page without all three is not finished.

That is the whole method. A pricing page is `content` width + `PageHeader` + `.jp-cols[data-cols="3"]` of `Card`s. A login page is `prose` width + `PageHeader size="sm"` + setting rows + one primary button. Neither needs a new idea.

## When the parts genuinely do not cover it

Follow `guidelines/new-component.md`. In short: check it is really new, copy the nearest sibling's values, build it once in the page, and promote it into the system on the second use. Two local copies of the same solution means the system is already wrong.

## What must never be the answer

- A new font, a new accent hue, a new radius value, a new shadow.
- An inline `grid-template-columns` — it cannot collapse on a phone.
- A raw `--radius-sm` or hex value in a component.
- A spinner.
- "It's just this one page."

## A different product, not a different system

Set `data-brand`, do not rebuild the system — see `guidelines/brands.md`.

## Sixteen surfaces already built

**Sixteen surface archetypes are already built** from the existing parts, with no new components and no new colours — see `guidelines/surfaces/product.html` and `guidelines/surfaces/app-and-content.html`, which render in the Design System tab under **Surfaces**. Read them before designing a new screen type; the odds are it is already there.

The first sheet:

| Archetype | Body shape | Notes |
| --- | --- | --- |
| Analytics explorer | filters + `Chart` + `Table` | Filters lead; numbers answer a question |
| Log / trace viewer | `.jp-code` stream | Where the `--syn-*` tokens earn their place |
| Admin CRUD | `Table` + `.jp-setting-row` panel | Every form component meets here |
| Public status | semantic colour only | 90 days of uptime with no chart |
| Auth | `prose` width, narrow column | `PageHeader size="sm"` |
| API reference | prose + `.jp-code` pairs | Editorial mode reads as documentation |

## Before you ship it

`guidelines/finishing.md` is the checklist for what breaks when real content arrives — long names, zero items, stale timestamps, misaligned card rows, layout shift. Composing the page correctly is half the work; the other half is content you did not choose.

## Known thin spots

Honest list of what a new project will hit first, so you know you are not misreading the system:

- **Multi-step flows are undefined.** `.jp-setting-row` covers the settings pattern and a stepper is built in `guidelines/surfaces/app-and-content.html`, but the stepper is not a component yet.
- **Chart types beyond the eight shipped** (funnel, gantt, sankey) are built per project on the shared anatomy in `guidelines/charts.md`.
- **No auth, pricing, onboarding, palette, diff or board template.** All are built in `guidelines/surfaces/` as reference compositions; none is a `templates/` starting folder yet. Promote one when you have used it twice.
