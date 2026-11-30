Use `PageHeader` as the first element of every page — dashboards, docs, indexes and articles alike. Never hand-roll a title block.

```jsx
<PageHeader
  eyebrow="Index"
  title="Projects"
  lede="Eighteen things built between 2019 and 2026."
  meta={['18 projects', '2019 — 2026']}
  actions={<Tabs items={['All', 'Shipped', 'Archive']} />}
/>
```

`size="lg"` for landing and index pages, `md` for dashboards, `sm` for panels and dialogs. `divider` adds the hairline Console pages use; Editorial pages leave it off and let the lede breathe.
