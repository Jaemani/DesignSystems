Use `Radio` for 2-3 mutually exclusive options that benefit from being visible at once. Stack them 10px apart inside a `Field`.

```jsx
<Field label="Visibility">
  <Radio name="vis" label="Public" description="Anyone with the link." defaultChecked />
  <Radio name="vis" label="Private" />
</Field>
```
