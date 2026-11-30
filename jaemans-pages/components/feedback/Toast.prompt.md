Use `Toast` to confirm something that already happened. Title is past tense and specific; description carries the detail.

```jsx
<Toast tone="success" icon={<Icon name="circle-check" size={15} />} title="Deployed to production" description="edge-cache · 38s" action={<Button variant="link">View</Button>} />
```

Stack bottom-right, 8px apart, newest at the bottom. Auto-dismiss at 5s unless it carries an action.
