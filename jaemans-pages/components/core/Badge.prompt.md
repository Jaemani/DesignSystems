Use `Badge` for machine state — deployment status, environment, severity. Content is one or two words, rendered uppercase mono automatically.

```jsx
<Badge tone="success" dot>Live</Badge>
<Badge tone="warning">Degraded</Badge>
<Badge variant="outline">v2.4.0</Badge>
```

For user-authored labels (tags, topics, filters) use `Tag` instead — it is sentence-case and can be interactive.
