# UI kit — Console dashboard

The product surface of Jaeman's Pages: a deployment console. Dark by default, compact density, steel-cyan accent, 6px controls / 8px cards.

## Screens
| File | What it shows |
| --- | --- |
| `AppShell.jsx` | Sidebar, top bar, page header, ⌘K command palette, wordmark lockup |
| `OverviewScreen.jsx` | Stat row, requests chart, services table, activity feed |
| `ServicesScreen.jsx` | Tabs + filter chips + dense table with row actions and an empty state |
| `SettingsScreen.jsx` | Two-column settings rows, every form primitive, danger zone |
| `index.html` | Wires them together — nav, theme toggle, deploy dialog, toasts |

## Interactions worth clicking
- Sidebar switches screens; unbuilt screens show an honest blank state.
- Sun/moon in the top bar flips `data-theme` — every token follows, nothing is hard-coded.
- **Deploy** opens a confirm dialog; confirming fires a toast that auto-dismisses at ~5s.
- **⌘K** (or the search box) opens the command palette; Escape closes it.
- The Services filter field and tabs actually filter the table.

## Rules this kit demonstrates
- One primary button per view. Everything else is secondary or ghost.
- Numbers are mono and right-aligned; labels are mono uppercase at 10px.
- Charts use `--chart-1…5` in order; the current period is solid accent, history is the quiet tint.
- No component re-implements styling — everything comes from the bundle plus tokens.
