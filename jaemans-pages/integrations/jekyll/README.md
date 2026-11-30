# Applying the system to the Jekyll blog (blog.jaemani.com)

Supersedes the earlier draft in this folder, which used a `.jp-card` /
`.jp-tag` / lucide-icon scheme that was never adopted. What ships here now
matches the chrome already live on work.jaemani.com, writing.jaemani.com and
colophon.jaemani.com exactly — same header, same footer, same theme toggle,
same class names — so the blog stops being a fourth, slightly different
dialect of the system.

For moving `Jaemani.github.io` off jekyll-theme-chirpy onto layouts styled
entirely by this design system. No build step, no Sass pipeline, no npm.

## 1. Vendor the design system

Copy these into the site, keeping the folder shape:

```
your-site/
  assets/ds/
    styles.css            ← this project's root styles.css
    tokens/*.css
    components/components.css
  assets/shared/
    site.css               ← the site chrome shared by every jaemani.com page
    site.js                ← theme-toggle behaviour
```

`styles.css` only contains `@import` lines, so the relative paths keep
working as-is. Jekyll copies `assets/` verbatim — nothing to configure.
Fonts load from `assets/fonts/` via `tokens/fonts.css` — copy that folder
alongside the CSS. The Google Fonts import in the same file is only a backup.

## 2. Drop in the layouts

Copy `_layouts/` and `_includes/` from this folder into the site root.
They replace Chirpy's equivalents:

| File | Renders |
| --- | --- |
| `_layouts/default.html` | Shell: head, header, footer. Generic pages wrap this directly. |
| `_layouts/home.html` | The **Ledger** — reverse-chronological index grouped by year, one line per post: date, title, one-sentence dek (from the post's auto-excerpt), and — quietly, in faint mono under the dek — the post's own `categories`. No tag cloud, no card grid, no separate `/tags/` or `/categories/` pages: this is the whole navigation surface. |
| `_layouts/post.html` | A post — Editorial mode, serif body, 512px measure (not `ch` — see `guidelines/type-body.html` on why), kramdown footnotes styled in, optional `page.motivation` renders as "이 글을 쓰게 된 계기"; older/newer post pager via Jekyll's built-in `page.previous`/`page.next`. |
| `_layouts/page.html` | Generic prose page (About, etc.) — same prose treatment as a post, no date/pager. |
| `_includes/head.html` | Meta, canonical, feed link, and the conditional stylesheet includes below. |
| `_includes/header.html` · `footer.html` | Exactly `site-header.html` / `site-footer.html` from `pages/_shared/` — not a blog-specific variant. |

Then in `_config.yml`:

```yaml
# remove the `theme: jekyll-theme-chirpy` line entirely
defaults:
  - scope: { path: "", type: posts }
    values: { layout: post, permalink: /posts/:title/ }
  - scope: { path: "", type: tabs }
    values: { layout: page, permalink: /:title/ }
```

## 3. What to delete from Chirpy

`_sass/`, `_javascript/`, `assets/css/jekyll-theme-chirpy.scss`, the
`_data/locales` and `_data/origin` trees, `_includes/sidebar.html` and every
other Bootstrap/FontAwesome-dependent include, and the npm/rollup/purgecss
toolchain. The system replaces all of it.

Also drop Chirpy's own `archives` / `categories` / `tags` layouts and tabs —
the Ledger already **is** the archive, and categories are shown inline
rather than through dedicated taxonomy pages. Front-matter `categories:` on
each post is still read (it drives the quiet label in the Ledger); it just
no longer routes to its own page.

## 4. Modes

Every page sets `data-mode="editorial" data-theme="dark"` on `<html>` —
serif display, warm text, the same mode used by writing.jaemani.com. There
is no console-mode variant of this integration; if a stats/dashboard page
is ever needed on the blog, start from `ui_kits/console-dashboard/` instead.

## 5. Prose

Two page-specific stylesheets, linked conditionally by `_includes/head.html`
based on `page.layout`:

- `assets/css/ledger.css` — the year-grouped index (`home.html`)
- `assets/css/post.css` — post/page prose: headings, lists, blockquote,
  code, kramdown's `.footnotes` block, the "이 글을 쓰게 된 계기" aside, and
  the post pager

Both are additive on top of `styles.css` — they set no color, no font, no
spacing value that isn't a token reference.

## Still to do (needs the site owner)

- Decide the eventual relationship between `writing.jaemani.com` (currently
  a genuine empty state) and `blog.jaemani.com` (this integration) — one
  portal pointing at the other, or one absorbed into the other.
- Comments: `comments: true` was Chirpy's default; this integration ships
  with no comment system configured. Giscus can be added to `post.html` if
  wanted, but nothing here assumes it.
