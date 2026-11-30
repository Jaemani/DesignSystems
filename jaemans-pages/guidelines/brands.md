# Brands — one system, many products

A project that is not the personal site should still look like it came from the same hands, but it does not have to be steel-blue. That is what `data-brand` is for.

## Which one

**First question: whose product is it?** If it is Jaeman's own, use no brand — the steel accent is what makes his tools read as one family. Brands are for products that belong to someone else.

| Brand | Hue | Reads as | Good for |
| --- | --- | --- | --- |
| *(none)* | steel blue `#5497B1` | the house | Jaeman's Pages itself and **every project Jaeman builds for himself** — personal apps, the blog, internal tools and dashboards. "Infra dashboard" below means someone else's product |
| `indigo` | blue-violet | technical, precise | developer tools, APIs, infra dashboards |
| `moss` | quiet green | calm, non-corporate | content tools, health, finance-lite, anything "growth" |
| `plum` | muted violet | editorial, a little warm | creative tools, writing, portfolios for others |
| `graphite` | none — neutral | maximally quiet | client work where *their* logo is the only colour; B2B admin |

`<html data-brand="moss">`. Combine freely with `data-theme` and `data-mode`.

## What a brand changes, and what it must not

**Changes (≈12 values per theme):** accent and its hover/active/text/quiet/border; on-accent text; emphasis; link trio; focus ring; selection; info (which follows the brand so there is never a second blue); `--chart-1`.

**Never changes:** surfaces, text colours, borders, success/warning/danger, `--chart-2…5`, type, spacing, radius, shadows, motion. These are the system's identity. A brand that overrides a surface is a different design system.

## Making a new one

1. Copy `guidelines/brand-template.css` into the **project** — not into this system. Rename `yourbrand`.
2. Pick one hue. Derive dark accent ≈ `oklch(0.62 0.08 H)`, dark accent-text ≈ `oklch(0.76 0.07 H)`, light accent ≈ `oklch(0.47 0.08 H)`. Keep chroma ≤ 0.10.
3. Link it after `styles.css`, set `data-brand`.
4. Open `guidelines/_contrast-sweep.html?brand=yourbrand&css=/path/brand.css`. **It must report 0 below 4.5:1.**
5. Look at a primary button, a link in a paragraph, a selected nav item and a line chart — in all four theme × mode combinations. The accent should be the only colour on each.
6. If it is used in two projects, promote it into `tokens/brands.css` and add a row above.

## Pitfalls

- **Warm hues against navy.** Oranges and reds fight the cool canvas and collide with `--warning`/`--danger`. If the product must be warm, consider Editorial mode as its default instead of a warm brand on Console.
- **Saturated brand colours.** A client's `#0066FF` will look loud here. Desaturate it for the UI accent and keep the exact value for the logo only.
- **`graphite` + primary buttons.** With no hue, the primary button is a neutral fill; make sure there is exactly one per view, or nothing reads as primary.
