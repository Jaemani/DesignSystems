Use `Tooltip` to name icon-only controls and surface shortcuts. Appears on hover and focus, disappears instantly on leave.

```jsx
<Tooltip content={<>Command palette <Kbd>⌘K</Kbd></>}>
  <IconButton label="Command palette"><Icon name="command" size={15} /></IconButton>
</Tooltip>
```
