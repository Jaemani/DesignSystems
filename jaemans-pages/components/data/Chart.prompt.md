Time series and buckets — line, area, bar (grouped when multi-series), stacked, sparkline.

```jsx
<ChartLegend items={[{ name: 'api' }, { name: 'web' }]} shape="line" />
<Chart type="line" labels={days} series={[{ name: 'api', values: a }, { name: 'web', values: b }]} format={(v) => v + 'ms'} />
<Chart type="bar" data={builds} labels={['Mon', 'Sun']} height={110} color="var(--chart-2)" />
```

- `series` for multi-series; colours default to `--chart-1…5` in order. More than five → group the tail as "Other".
- Pass one label per point: the axis prints first/last only, the hover readout uses every one.
- `area` = volume; `stacked` = parts of a total (readout adds a Total row). Never stack lines.
- Single series needs no legend — the card title names it.
