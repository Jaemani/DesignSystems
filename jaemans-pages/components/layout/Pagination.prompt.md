Use `Pagination` below a `Collection` or `Table`.

```jsx
<Pagination status="5 of 128" onMore={loadMore} moreLabel="Load 123 more" />
<Pagination align="split" prev={<Button variant="ghost">Previous</Button>} next={<Button variant="ghost">Next</Button>} />
```

There is deliberately no numbered pager — the system prefers load-more for content and cursor prev/next for data.
