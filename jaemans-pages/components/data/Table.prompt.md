Use `Table` for records the user scans and compares. Numbers use `numeric: true` so they right-align in tabular mono.

```jsx
<Table
  columns={[{ key: 'name', label: 'Service' }, { key: 'status', label: 'Status', render: (r) => <Badge tone="success" dot>{r.status}</Badge> }, { key: 'p95', label: 'p95', numeric: true }]}
  rows={rows}
/>
```

First column is the identifier and renders in primary text. Wrap in a `Card` with a title for a section header.
