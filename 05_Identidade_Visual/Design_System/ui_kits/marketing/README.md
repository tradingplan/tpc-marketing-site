# Marketing site — UI kit

Recreates the public-facing surface at `tradingplan.com.br`. Header w/ ticker strip, dark hero, course/e-book/tools catalogue, magos-do-mercado quote band, and a dark footer.

## Files

- `index.html` — the demo composition.
- `Header.jsx` — sticky header + scrolling ticker strip (DOLFUT, WINFUT, IBOV, …).
- `Hero.jsx` — dark, chalkboard-style hero with the bull-green emphasis.
- `Catalogue.jsx` — `MktCatalogue` (course grid), `MktEbooks` (download rows), `MktTools` (calculator grid).
- `Quotes.jsx` — Magos-do-Mercado quote strip.
- `Footer.jsx` — dark footer with three link columns.
- `marketing.css` — all marketing-site styles.

## Notes

Click-thru limited to chip filters and hover states — this is a high-fidelity look-and-feel mock, not a working LMS. The ticker strip auto-scrolls.

## Composition

```jsx
<div>
  <MktHeader />
  <MktHero />
  <MktCatalogue />
  <MktEbooks />
  <MktTools />
  <MktQuotes />
  <MktFooter />
</div>
```
