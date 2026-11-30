# UI kit — Case study (Editorial mode)

The content side of the site: a project write-up. Editorial mode — serif display, warm off-white text on navy, square corners, copper accent, comfortable density.

## Files
| File | What it shows |
| --- | --- |
| `SiteChrome.jsx` | Serif wordmark header with underline nav, image `Figure` placeholder, three-column footer |
| `CaseStudyPage.jsx` | Hero, tag row, meta band, numbered sections, pull quote, results band, prev/next |
| `index.html` | Sets `data-mode="editorial"` on `<html>` and wires the theme toggle |

## Interactions
- Theme toggle flips dark navy ↔ warm paper. Both are Editorial; nothing else changes.

## Rules this kit demonstrates
- Display type is Newsreader at weight 500 — never 300 on dark, where thin serifs disappear.
- Body is `--text-md` / 1.75 at a 60ch measure, in `--text-secondary` (#C4BCAF), which is the contrast floor for long-form.
- Section numbers, eyebrows and captions are mono uppercase; everything else is serif or sans.
- Images are square-cornered and sit flush to the measure. **Placeholders are intentional** — drop real work in and delete the `Figure` label.
- Copper appears roughly three times per page: one italic word, section numbers, the quote rule.
