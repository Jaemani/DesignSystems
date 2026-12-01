Use `Menu` when a choice should open a list that looks the same on every device: language, sort order, view. A native `Select` opens the platform picker (a wheel on iOS, a sheet on Android), which breaks the page's type and spacing; keep `Select` for form fields, where the platform picker is the right tool.

Two to six items. More than that, or anything typed, is a form field.

```jsx
<Menu variant="mono" ariaLabel="Language" label="KO" items={[
  { label: '한국어', hint: 'KO', href: '/', current: true },
  { label: 'English', hint: 'EN', href: '/en/' },
  { label: '中文', hint: 'CN', href: '/zh/' },
]} />
```

Static HTML (no React):

```html
<details class="jp-menu" data-variant="mono">
  <summary aria-label="Language">KO<span class="jp-menu-caret">…caret svg…</span></summary>
  <ul class="jp-menu-list">
    <li><a href="/" aria-current="true"><span class="jp-menu-check">✓</span><span>한국어</span><span class="jp-menu-key">KO</span></a></li>
    <li><a href="/en/" hreflang="en" lang="en"><span class="jp-menu-check"></span><span>English</span><span class="jp-menu-key">EN</span></a></li>
  </ul>
</details>
```

Each item's label is written in its own language (`lang` on the link), so a reader who cannot read the current page can still find theirs. `theme.js` closes an open menu on an outside click or Escape.
