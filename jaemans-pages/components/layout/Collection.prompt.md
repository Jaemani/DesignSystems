Use `Collection` for any list of linked entries. The three layouts are not interchangeable styling — pick by the shape of the content.

```jsx
<Collection layout="ledger" items={notes} groupKey="group" meta={['128 entries', '2019 — 2026']} />
<Collection layout="plates" items={projects} columns={2} />
<Collection layout="deck" items={experiments} />
```

- **ledger** — many entries scanned by date. Notes, archives, changelogs, search results.
- **plates** — work that sells itself visually. Projects, case studies.
- **deck** — a handful of items with a story each; the top card opens.

Never build a bespoke list layout for a new page. If none of the three fit, the page probably wants a `Table`.
