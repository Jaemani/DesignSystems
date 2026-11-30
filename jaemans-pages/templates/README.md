# Templates

Starting folders for a new page. Each is a Design Component that loads this system through `ds-base.js`, so a consuming project edits one line (`base`) and the page is styled.

| Template | Mode | Use for |
| --- | --- | --- |
| `dashboard-page/` | Console | App screens — sidebar, top bar, stat row, table card, empty state |
| `docs-page/` | Console | Documentation — grouped nav, prose article, callouts, on-this-page rail |
| `index-page/` | Editorial (switchable) | Any collection — plates, ledger or deck, chosen with the `layout` tweak |
| `article/` | Editorial | Long-form writing — serif hero, prose measure, pull quote, prev/next |
| `landing-page/` | Editorial | Homepage — hero, selected work, recent writing, availability |
| `status-page/` | Either | 404, 500 and offline — `state` tweak switches them |

Every one exposes a `theme` tweak (dark/light) and sets `data-mode` itself. All imagery is a labelled `Figure` placeholder — replace, do not delete the frame.

**Which one:** if the page is mostly data → dashboard. Mostly reading → article. Mostly links → index. Mostly explanation → docs. Mostly persuasion → landing. If it is none of those, start from the closest and keep the header, section rhythm and width — those three are what make pages look like one family.
