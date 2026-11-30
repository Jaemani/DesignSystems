Use `IconButton` in dense chrome where a text button would crowd — toolbars, table row actions, panel headers. Never in a form footer.

```jsx
<IconButton label="Refresh"><Icon name="refresh-cw" size={15} /></IconButton>
<IconButton label="Filter" variant="outline" active><Icon name="sliders-horizontal" size={15} /></IconButton>
```

`label` is required. Default variant is `ghost` (no border until hover); `outline` when it must read as a control at rest.
