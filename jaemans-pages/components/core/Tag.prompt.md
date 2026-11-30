Use `Tag` for content labels and filter chips — anything a person wrote. Machine state belongs in `Badge`.

```jsx
<Tag>TypeScript</Tag>
<Tag interactive selected onClick={toggle}>Systems</Tag>
<Tag onRemove={() => drop(id)}>postgres</Tag>
```
