Use `Skeleton` while content loads. The system has no spinner — a skeleton preserves layout, a spinner throws it away and then reflows.

```jsx
<Skeleton variant="text" lines={3} />
<Skeleton variant="block" height={180} />
<Skeleton variant="circle" width={28} height={28} />
```

Match the real content's shape and count. Three skeleton rows standing in for a ten-row table is worse than ten. Below ~300ms of expected wait, show nothing at all.
