Use `Tabs` for peer views of the same object. `underline` sits directly under a page header; `pill` lives inside a card or toolbar.

```jsx
<Tabs items={[{ value: 'overview', label: 'Overview' }, { value: 'logs', label: 'Logs', count: 12 }]} onChange={setTab} />
<Tabs variant="pill" items={['24h', '7d', '30d']} />
```
