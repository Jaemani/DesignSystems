# Finishing

The gap between a design that screenshots well and one that survives contact with real content and real users. Everything here has bitten a shipped page. Work down the list before calling a screen done.

Most of these are invisible in a mock because a mock contains content you chose. Production contains content you did not.

---

## 1 · Content you did not choose

The single largest source of late-stage defects. For every screen, look at it with:

- **A name three times longer than yours.** "api-gateway" becomes "internal-payments-reconciliation-worker". Does it truncate, wrap, or break the layout? Decide which, deliberately, using `.jp-truncate` or `.jp-clamp-2`.
- **A name in one character.** "A". Does the layout collapse or leave an absurd gap?
- **Zero items.** Every list, table, feed and collection needs its `EmptyState` designed and reachable. "It won't be empty" is false — it is empty on day one for every new user.
- **One item.** A grid built for three often looks broken with one.
- **Ten thousand items.** Does the count still read (`1,284` not `1284`), and is there a `Pagination`?
- **A pasted URL with no spaces.** The base layer sets `overflow-wrap` on text elements; if you introduce a new text container, it needs the same.
- **Missing optional data.** No description, no avatar, no timestamp. A missing value renders as `—`, never as an empty gap and never as `null` or `0`.

## 2 · Numbers

- Thousands separators everywhere a number can exceed 999.
- `font-variant-numeric: tabular-nums` on anything that stacks vertically, so digits line up. `.jp-table [data-numeric]` and `.jp-stat-value` already do; new numeric columns must.
- **Zero, negative and null are three different things.** `0` is a measurement; `—` is an absence. Never show `0` for "we don't know".
- Round consistently. `84ms` and `1.4s` in one column is a unit bug, not a formatting choice.
- Percentages: state the base. "+12%" over what period? The `.jp-stat-foot` slot exists for exactly this.
- Deltas need direction *and* meaning: for error rate, down is good. Do not assume up is green.

## 3 · Alignment across siblings

Cards in a row must align at **every internal row**, not just at the top. A badge on one card, a two-line title on another, or a longer description silently pushes that card's button out of line — it looks like a rendering bug and it is the most common polish failure in a card grid.

Use subgrid, as `.jp-plans` / `.jp-plan` does: the row tracks live on the parent, so badge, title, price, body, action and footer sit on shared baselines regardless of content length. `min-height` guesses on the description are the hack this replaces — they break the moment content is one line longer than you guessed.

The same rule applies to any repeated block: feed rows, settings rows, stat cards, plan cards.

## 4 · States, not just the happy path

Every interactive element has five states and most designs draw one:

| State | Check |
| --- | --- |
| default | — |
| hover | Only meaningful with a pointer — see §7 |
| focus-visible | Must be visible on **every** focusable element, including cards and links |
| active | Something must change on press |
| disabled | Still readable at 45% opacity, and the reason is stated somewhere |

Combinations are where bugs live: selected **and** hovered, disabled **and** focused, active **and** truncated. And per container: loading (`Skeleton`), empty (`EmptyState`), error, partial (some data arrived), stale (data is old but shown).

## 5 · Layout shift

- A `Skeleton` must occupy the **same dimensions** as the content it replaces. A 3-row skeleton for a 10-row table causes a jump, which is worse than a slower render.
- An error message appearing under a field must not push the submit button. Reserve the space or overlay it.
- A scrollbar appearing changes the content width. Check a list at the boundary where it starts scrolling.
- Images need `aspect-ratio` before they load. `Figure` handles this; a raw `<img>` does not — which is one reason raw `<img>` is banned.
- Fonts: `font-display: swap` means a reflow. Check that the fallback metrics are close enough that the swap is not a jolt.

## 6 · Text and type details

- **Optical alignment of icon + text.** An icon centred by the box is usually 1px low next to text. The system uses `margin-top: 1px` on `.jp-callout-icon` and `.jp-plan-features i` for this — it is not noise.
- Single-line labels want `--leading-none`; multi-line copy wants `--leading-relaxed`. Using one value for both makes single lines feel loose and paragraphs feel tight.
- `text-wrap: pretty` on headlines to avoid a one-word last line.
- Machine strings render verbatim. Never `text-transform` a filename, path, hash, version or identifier.
- Sentence case everywhere except the mono micro-label — including tooltips, placeholders and error text, which are the three places it usually slips.
- A placeholder is not a label. It disappears when typing starts.

## 7 · Touch and pointer

Run `guidelines/_mobile-audit.html` — it loads every kit, template and integration in a 390px frame. Its decisive column is **Scrolls X**: the frame is asked to scroll sideways and the resulting `scrollX` is reported. A width-based check is not enough, because a row of small children laid out past the edge scrolls the page while every element measures under the viewport.

Current state, measured: **all seven pages are clean on all four axes** — no sideways scroll, nothing laid past the edge, no text under the 11px floor, no control under `--tap-min`. "Clean" means exactly that in the harness and in this document; if the two ever disagree, the harness is right.

Six things worth knowing in advance:

- **A fixed sidebar is the first thing that breaks.** `.jp-app-shell` / `.jp-docs-shell` hide their rail below 720px; the product then owes the user `.jp-mobilebar`. A hidden rail with no replacement is a dead end, not a responsive layout.
- **Tables never fit.** A five-column table has a floor width no phone satisfies. The wrapper scrolls, not the page — `Table` emits `.jp-table-wrap` for this. A hand-written `<table class="jp-table">` gets `display:block; overflow-x:auto` under 720px as a fallback.
- **A container with `overflow-x` inside a flex or grid parent needs `min-width: 0`**, or it refuses to shrink and the page overflows anyway. `.jp-card`, `.jp-card-body` and `.jp-app-main > *` all carry it.
- **An app shell with `height: 100vh; overflow: hidden` cannot scroll on a phone.** Release both under 720px — but releasing it leaves nothing containing the *horizontal* axis, so pair it with `overflow-x: clip` or the page gains sideways scroll from any single overflowing child.
- **A bare `<a>` in a nav is a tap target and the floor missed it.** The `min-height` list covered `.jp-btn`, `.jp-navitem`, `.jp-tab` and friends — element classes — while the most common control in the system is an unclassed anchor inside `.jp-site-nav`, `.jp-pagehead-aside`, `.jp-crumbs` or a plain `header nav`. Those now carry the floor, scoped to nav containers so an `<a>` inside a sentence is untouched. Watch for this shape whenever you add a nav.
- **A bare `1fr` keeps its min-content floor.** `grid-template-columns: 96px 1fr` looks safe and is not: one long heading or a `<pre>` inside the second column pushes it past the edge, because `1fr` means `minmax(auto, 1fr)`. Write `minmax(0, 1fr)` unless you specifically want the floor.
- **Raw `px` font sizes bypass the mobile type floor.** `fontSize: 10` in a JSX style object is an adherence violation for a second reason: the `--text-2xs` floor at 720px cannot reach it, so it stays 10px on a phone. This is how 10px text survived to the audit in three kits.
- **Offset overflow is invisible to a width check.** An inline `display:flex` row without `flex-wrap` lays its children out past the edge; each child measures small, so nothing looks wide and the page still scrolls. This is rule #11's trap with flex instead of grid — the fix is `flex-wrap: wrap`, and the detection is `getBoundingClientRect().right`, never `width`.


- `--tap-min` (44px) is a floor **and** the targets must not overlap. Two 44px targets 4px apart are one mis-tap.
- Hover has no meaning on touch. The base layer neutralises `:hover` background under `@media (hover:none)`; anything hover-only needs a tap equivalent, and a tooltip that only appears on hover is invisible on a phone.
- A fixed bottom bar covers the last row. `.jp-mobilebar` adds `env(safe-area-inset-bottom)`; the scrolling content still needs matching bottom padding.
- Sticky headers cover anchor targets. Handled globally by `:target { scroll-margin-top }` — keep it if you change the header height.

## 8 · Accessibility that is also just quality

- **Colour is never the only signal.** A status badge carries a dot *and* a word. Someone printing in greyscale or with deuteranopia loses the colour entirely.
- Every icon-only control needs a label. `IconButton` requires `label` for this reason.
- Focus order follows visual order. A sidebar rendered last in the DOM tabs last, which is wrong.
- Contrast: check both themes **and** both modes — four combinations. Brands add more, but a brand only changes the accent, so per brand you only need `--accent-text` against `--canvas` and `--text-on-accent` against `--accent`.
- Anything a reader is meant to read sits at `--text-muted` or better. `--text-faint` is for hairlines, separators, placeholders, field icons and empty-`Figure` labels — nothing else. This trips repeatedly on the slots that *look* decorative but are not: column headers, sidebar counts, code comments, line numbers, and the base period under a stat delta.
- `prefers-reduced-motion` — the `Skeleton` pulse already respects it; new animation must too.

## 9 · The things nobody checks

- **Relative timestamps go stale.** "2m ago" is wrong after the tab sits open for an hour. Either tick it or use an absolute time.
- **Text over an image** needs a protection layer, always. An image you tested against is not the image a user uploads.
- **Autofill** repaints inputs bright yellow and ignores `background-color`. Handled in the base layer for `input`; check any custom field.
- **Print.** A dashboard rarely needs it; an invoice, a report and an article always do. Dark backgrounds print as ink.
- **Copy-paste.** Can a user select the identifier they need? A value rendered as a background image or split across elements cannot be copied.
- **The first row's border.** A row with `border-top` inside a container that also has a border draws a double line. Check the first and last child of every list.
- **Long words in narrow columns.** A German or Korean compound in a 120px column.
- **Browser zoom at 150%** and a 320px-wide phone — the two cheapest ways to find a broken layout.

## 10 · Before you call it done

1. Both themes, both modes.
2. 320px, 768px, 1440px.
3. Tab through the whole screen without a mouse — is focus always visible, always in order?
4. Empty, loading, error for every container.
5. One item, and a hundred.
6. Longest plausible string in every text slot.
7. Every number: separator, unit, alignment, and what zero means.
8. Read the copy out loud. Buttons name actions, errors name fixes, nothing says "Oops".
