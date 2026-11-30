# Using this system outside React

The React components are the *convenience* layer, not the system. Three layers ship, and the lower two work in any stack that can load a stylesheet.

| Layer | What it is | Works in |
| --- | --- | --- |
| **Tokens** | `styles.css` → 240 tokens, 679 scoped values across 23 scopes | Anything. Also exported as `tokens.json`. |
| **Classes** | `.jp-btn`, `.jp-card`, `.jp-table`, `.jp-plans`, `.jp-pagehead`, … | Anything — plain HTML, Vue, Svelte, Astro, Rails, Django, Go templates, Jekyll |
| **Components** | `<Button>`, `<Collection>`, `<Chart>` | React only |

**The class layer is the real API.** Every React component in this project is a thin wrapper that emits one of these classes with `data-*` attributes for variants — nothing is implemented in JS that a `class` and a `data-variant` cannot express. That is deliberate: it means a Svelte project and a React project rendering the same button produce byte-identical DOM.

```html
<!-- these are equivalent -->
<button class="jp-btn" data-variant="primary" data-size="sm">Deploy</button>
```
```jsx
<Button variant="primary" size="sm">Deploy</Button>
```

## Minimum setup, any stack

```html
<html data-theme="dark">
<head>
  <script src="/assets/theme.js"></script>          <!-- sync, before styles: prevents the flash -->
  <link rel="stylesheet" href="/assets/ds/styles.css">
  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js" defer></script>
</head>
```

Copy `styles.css`, the `tokens/` folder, `components/*.css` and `assets/fonts/` — keeping the folder shape, because `styles.css` is a list of relative `@import`s. Nothing else is required and there is no build step.

## Theme switching

Two strategies, both supported, **one per project**:

- **Attribute** — `<html data-theme="light">`. What `assets/theme.js` and the templates use.
- **Class** — `<html class="light">`. What Tailwind's `darkMode: 'class'`, `next-themes` and most Vue/Svelte theme plugins toggle.

`tokens/semantic.css`, `tokens/brands.css` and `tokens/syntax.css` carry both selectors on every light scope, so neither is second-class. Mixing them on one page means one wins by source order — pick one.

Dark is the default and needs no attribute at all.

## Tailwind

`integrations/tailwind/pages-preset.js` maps the tokens onto Tailwind's theme:

```js
module.exports = { presets: [require('./integrations/tailwind/pages-preset')] };
```

Every value points at the custom property rather than a literal, so `bg-surface-1` and `text-accent-text` stay correct through a theme, mode or brand switch with no rebuild. The preset is additive — you still link `styles.css` for the tokens and the `.jp-*` classes.

Do **not** use Tailwind's default palette alongside this. `bg-slate-800` is not a system colour and will drift.

## Other stacks

- **Vue / Svelte / Astro / Lit** — use the class layer. Wrap it in your own components if you want a typed API; keep the class names and `data-*` attributes identical so the DOM matches.
- **Jekyll / Hugo / Eleventy** — see `integrations/jekyll/`, which is a full worked example: layouts, includes, and a prose stylesheet mapping markdown output onto the tokens.
- **Tailwind-free plain HTML** — nothing to do. The sixteen sheets in `guidelines/surfaces/` are exactly this: real screens built from classes and tokens, no framework, no build step. Read one to see the class layer used at full scale.
- **React Native / Flutter** — read `tokens.json`. The class layer does not apply, and neither do the layout classes; the palette, type scale, spacing and radius values do.
- **Figma** — `tokens.json` scopes map to variable collections. `base` is the default mode; each other key is a scope selector.

## What does not travel

- `Chart`, `Collection` and the layout components have React implementations only. Their CSS classes exist, so the markup is portable — the data-shaping is not.
- `assets/theme.js` is a plain IIFE with no dependencies; it works anywhere, but a framework with its own theme provider should keep that provider and just write the same attribute or class.
- Nothing here depends on a bundler, a CSS-in-JS runtime, PostCSS, or Sass. If a step in your pipeline needs to process `styles.css`, it only needs to follow `@import`.

## Production note

`styles.css` is a chain of `@import`s, which in a browser means sequential requests. For production, concatenate the closure into one file — any bundler does this, or `cat` them in `@import` order. The order matters: `fonts → palette → typography → spacing → radius → elevation → motion → semantic → base → brands → syntax → breakpoints → components → layout` (the order in `styles.css` — copy it from there rather than from memory).


## Remote fonts under a bundler (2.4.1)

`tokens/fonts.css`, `tokens/hangul.css` and `tokens/hanzi.css` open with a Google Fonts `@import`. Linked directly, that works. Bundled (Vite/Astro, webpack, Parcel), a remote `@import` inside an imported file is dropped without a warning, and Hangul serif headings and every Hanzi fall back to OS fonts. Link the same URLs from the page `<head>` instead, and allow `fonts.googleapis.com` (style-src) and `fonts.gstatic.com` (font-src) in the CSP. `measure-page.mjs` lists the fonts that actually drew glyphs; `Noto Serif CJK KR` or `AppleMyungjo` there means the link is missing.
