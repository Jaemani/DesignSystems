Use `EmptyState` inside any container that can be empty — tables, collections, panels, search results, 404 pages.

```jsx
<EmptyState icon="search" title="No services match “edge”" actions={<Button variant="secondary">Clear filters</Button>}>
  Three services are hidden by the environment filter.
</EmptyState>
```

Copy rule: name what is missing and what to do. No exclamation marks, no illustrations, no emoji.
