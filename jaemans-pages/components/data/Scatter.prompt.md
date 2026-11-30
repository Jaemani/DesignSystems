Two measures per item — latency vs payload, cost vs usage.

```jsx
<Scatter xLabel="payload kb" yLabel="p95 ms" series={[{ name: 'endpoints', points: [{ x: 12, y: 84, label: '/users' }] }]} />
```

- One series is the common case; up to five.
- Points at 70% so overlap reads as density. Label points for the readout.
