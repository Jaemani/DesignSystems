Use `Card` to group related content. Elevation comes from the token, not from you — do not add your own box-shadow.

```jsx
<Card title="Deployments" action={<IconButton label="Refresh"><Icon name="refresh-cw" size={14} /></IconButton>}>
  <Table ... />
</Card>
<Card pad interactive onClick={open}>…</Card>
```

`outline` for low-priority groupings, `sunken` for wells (code, empty states). In Editorial mode cards lose their radius and shadow by design.
