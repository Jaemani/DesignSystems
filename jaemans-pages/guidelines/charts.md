# Charts

Every chart in the system is one of eight types, and all eight share one anatomy. A chart that is not one of these is built *from* this anatomy — same grid, same readout, same legend — so it looks like it came from here.

## Pick the type by the question

| Question | Type |
| --- | --- |
| How did one number move over time? | `Chart type="line"` (fill on) |
| How did several numbers move, relative to each other? | `Chart type="line"` + `series` + `ChartLegend shape="line"` |
| How much, over time? (volume, storage, cost) | `Chart type="area"` |
| How many per bucket? | `Chart type="bar"` |
| This period vs the last, per bucket? | `Chart type="bar"` + two `series`, the comparison in `--chart-5` |
| What is the total made of, per bucket? | `Chart type="stacked"` |
| What is one whole made of, right now? | `Donut` |
| Do two measures move together? | `Scatter` |
| Where is it concentrated, across two discrete axes? | `Heatmap` |
| Trend, inline, next to a number | `Chart type="sparkline"` inside `.jp-stat` |

If the question is "what is the number", it is a `StatCard`, not a chart.

## Anatomy — the parts every chart shares

1. **Grid** — three hairlines at 0 / 50 / 100%, `--border-subtle`, 1px non-scaling. Never vertical gridlines, never tick marks.
2. **Axis labels** — mono label face, `--text-2xs`, uppercase, `--text-muted`. **First and last only.** The hover readout carries every intermediate label; printing them all is chart chrome.
3. **No y-axis numbers.** The readout answers "how much"; the grid shows proportion. If the absolute scale matters, put the max in the card title ("Requests · peak 1.2k/s").
4. **Readout** — the one data tooltip: `--surface-3`, `--shadow-2`, `--radius-chip`, label on top in the label face, values in mono tabular. Multi-series lists every series at that x; stacked adds a Total row under a hairline.
5. **Legend** — `ChartLegend`, **above** the plot, left-aligned. Never inside the plot, never below it, never for a single series.
6. **Marks** — lines 1.5px round-joined; bars at 64% of their slot with `rx=1`; dots 7px at 70% opacity; donut ring ≈ size/9 with a 2px gap between slices.
7. **Hover dimming** — the non-hovered buckets drop to 45%. That is the only hover effect.

## Colour

- `--chart-1…5` in series order. Never a raw colour, never a semantic colour (`--success` is a state, not a series).
- **More than five series → group the tail as "Other"** in `--surface-2`. A sixth hue is not an option.
- **Ordered data** (rank, age bucket, severity) → one hue, stepped. `Heatmap` does this: five steps mixed from one `--chart-N` into `--surface-2` with `color-mix(in oklab, …)`. Use the same recipe for any ordered ramp.
- **Comparison to a previous period** → the previous period is `--chart-5` (the neutral slot). The current period keeps `--chart-1`.
- Charts follow theme, mode and brand automatically because every colour is a variable. Test in Editorial once: `--chart-1` becomes copper there.

## Building a chart type that is not here

Funnel, gantt, sankey, candlestick — they will come up. Build them in the project, and keep the anatomy:

- Wrap in `.jp-chart` + `.jp-chart-plot`, so sizing, the readout position and the label row come for free.
- Reuse `.jp-chart-readout` / `-k` / `-row` for the tooltip. Do not write a second tooltip.
- Reuse `.jp-legend` for the key. Do not write a second legend.
- Grid in `--border-subtle`, labels in `.jp-chart-labels`, colours from `--chart-N`.
- Marks: the weights above. If a mark has no analogue, match the line weight (1.5px) and the bar radius (1px).
- Non-uniform SVG scale (`preserveAspectRatio="none"`) distorts circles and text. Draw dots and labels as HTML over the SVG, as `Scatter` does.

Promote it to `components/data/` once it has been used twice.

## Do not

- 3D, gradients on bars, drop shadows on marks, animated draw-ins on load.
- Pie charts (use a ring), dual y-axes (use two charts), stacked lines (use stacked bars or area).
- A legend for one series; a readout that repeats the axis label as its only content.
- Colour as the only signal of good/bad — a red bar needs a label saying why it is red.
