Use `StatCard` in a row of 3-4 at the top of a dashboard. Value is the largest type on the screen; the label is mono uppercase.

```jsx
<StatCard label="p95 latency" value="84" unit="ms" delta="−9%" trend="up" foot="vs. last 7 days" />
```

`trend` is semantic, not arithmetic: a falling error rate is `trend="up"`.
