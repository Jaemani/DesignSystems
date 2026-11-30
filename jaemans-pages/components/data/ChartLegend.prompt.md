The one legend — swatch + name (+ value), above the plot or beside a ring.

```jsx
<ChartLegend items={[{ name: 'api' }, { name: 'web' }, { name: 'worker' }]} />
<ChartLegend items={regions} layout="stack" format={(v) => v + '%'} />
```

- Same order as the chart's series, so default colours line up.
- `shape="line"` for line series, square for everything else.
- Omit for single-series charts.
