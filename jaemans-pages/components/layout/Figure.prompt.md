Use `Figure` for every image, screenshot and video still. Raw `<img>` is not allowed in a page — the frame, radius and caption measure all come from here.

```jsx
<Figure ratio="4 / 3" label="Console screenshot" caption="The overview screen after the cache rewrite." />
<Figure src="/assets/hero.png" alt="" ratio="16 / 7" bleed />
```

With no `src` it renders a labelled placeholder, which is the correct shipping state while real imagery is missing. Say what belongs there.
