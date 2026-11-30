Use `Callout` inside docs and long forms for a note the reader must not miss. Two per page at most, or they stop working.

```jsx
<Callout tone="warning" title="Rotate keys first" icon={<Icon name="triangle-alert" size={16} />}>
  Existing tokens stop working the moment the domain moves.
</Callout>
```

The border and background both carry the tone — it is a full panel, never a coloured left edge alone.
