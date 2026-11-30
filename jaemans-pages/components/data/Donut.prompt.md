Share of one whole, five slices max — storage by type, traffic by region.

```jsx
<Donut data={[{ name: 'Images', value: 412 }, { name: 'Logs', value: 188 }, { name: 'Other', value: 64 }]} format={(v) => v + ' GB'} />
```

- Centre shows the total; hovering a slice swaps in its value and name.
- Ring, never pie. Keep `thickness` near size/9.
- Not for change over time — use Chart.
