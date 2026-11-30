Use `Icon` for every glyph. Icons come from Lucide at stroke-width 1.5 — never emoji, never hand-drawn SVG, never a second icon set.

```jsx
<Icon name="activity" size={16} />
<Icon name="chevron-down" size={14} strokeWidth={1.5} />
```

The host page must load Lucide once: `<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>`. Icons inherit `currentColor`, so colour them by setting `color` on the parent.
