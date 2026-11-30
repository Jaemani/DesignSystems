Use `Dialog` only for decisions that must block — destructive confirms and short focused forms. Never for information you could show inline.

```jsx
<Dialog
  open={open}
  title="Delete edge-cache?"
  description="This removes the service and its 3 environments. It cannot be undone."
  onClose={close}
  footer={<><Button onClick={close}>Cancel</Button><Button variant="danger">Delete</Button></>}
/>
```

**Accessibility is built in** — do not re-add it. Title → `aria-labelledby`, description → `aria-describedby`, focus is trapped and restored, body scroll locks. Put `data-autofocus` on the element that should receive focus first (usually Cancel on a destructive confirm, the first field on a form). Always pass `title`; an untitled dialog has no accessible name.
