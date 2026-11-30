Use `SideNav` as the left rail of any Console surface. Icons at size 15, one word labels where possible, counts in the trailing slot.

```jsx
<SideNav
  value={view}
  onChange={setView}
  sections={[{ label: 'Workspace', items: [{ value: 'overview', label: 'Overview', icon: <Icon name="layout-grid" size={15} /> }] }]}
/>
```

The active item is accent text on `--accent-quiet` — no left bar, no bold weight.
