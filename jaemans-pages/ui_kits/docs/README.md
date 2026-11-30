# UI kit — Docs site

Documentation surface. Console mode (compact, steel-cyan), three columns: nav / article / table of contents.

## Files
| File | What it shows |
| --- | --- |
| `DocsShell.jsx` | Sticky translucent header, grouped side nav, right-hand TOC, `/` search dialog |
| `DocsArticle.jsx` | Article body: lede, code block with CSS/React tabs, token table, callouts, prev/next |
| `index.html` | Wires them together with theme toggle and keyboard search |

## Interactions
- `/` or the header field opens search; Escape closes it.
- Side nav and the CSS/React tabs are live.
- Theme toggle flips `data-theme` — the header's blur layer is `color-mix` over `--canvas`, so it follows.

## Rules this kit demonstrates
- Prose measure caps around 68ch; body is `--text-md` at 1.7 line-height.
- Code blocks sit on `--code-bg` with the same hairline as cards, no syntax rainbow.
- Callouts are full tinted panels with a matching border — never a bare coloured left edge.
- The active TOC entry is the only accent-coloured text on the page.
