Intensity over two discrete axes — commits by day, errors by hour × service.

```jsx
<Heatmap rows={weeks} rowLabels={['Mon', 'Wed', 'Fri']} format={(v) => v + ' commits'} />
```

- Single hue, five steps mixed from one `--chart-N` into `--surface-2` — follows theme, mode and brand.
- Zero is surface-2, never a gap.
