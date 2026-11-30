Use `Input` for all free text. Inputs sit on `--surface-3` so they read as recessed against a card.

```jsx
<Input placeholder="Search projects…" icon={<Icon name="search" size={14} />} trailing={<Kbd>/</Kbd>} />
<Input multiline rows={4} placeholder="Notes" />
```

Focus draws a 1px accent border plus a 3px `--focus-ring` halo — do not restyle it.
