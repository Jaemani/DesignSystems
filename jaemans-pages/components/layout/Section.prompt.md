Use `Section` for every titled block inside a page. It supplies `--section-gap` below itself, which is 24px in Console and 40px in Editorial — that single token is why the two modes feel different at the same markup.

```jsx
<Section title="Services" actions={<Button size="sm">Add service</Button>}>
  <Table … />
</Section>
<Section index="01" title="The problem" lede="Cold starts were costing 1.4 seconds." rule>…</Section>
```

Never add your own `marginBottom` between sections.
