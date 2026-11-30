Use `Button` for any action; use at most one `variant="primary"` per view — the accent is a signal, not decoration.

```jsx
<Button variant="primary" iconLeft={<Icon name="rocket" size={14} />}>Deploy</Button>
<Button>Preview</Button>
<Button variant="ghost" size="sm">Logs</Button>
```

Variants: `primary` (accent fill), `secondary` (bordered surface — the default), `ghost` (chrome/toolbars), `danger` (destructive confirm only), `link` (inline in prose). Sizes `sm | md | lg` map to the `--control-height*` tokens, so Editorial mode automatically renders them taller and square-cornered.
