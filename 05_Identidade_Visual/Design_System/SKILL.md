---
name: trading-plan-design
description: Use this skill to generate well-branded interfaces and assets for Trading Plan Club (tradingplan.com.br), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Brazilian Portuguese, monochrome ink-on-paper chassis with bull/bear candle red+green as the only chromatic accents, hard-offset "ledger" shadows, no gradients, no emoji.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

Key files to know about:

- `README.md` — full design system overview: company context, content fundamentals (voice, casing, pt-BR Portuguese rules), visual foundations (color, type, spacing, motion), iconography. **Read this first.**
- `colors_and_type.css` — drop-in CSS variables and base type rules. Import into any HTML you produce with `<link rel="stylesheet" href="colors_and_type.css" />`. Exposes `--ink`, `--paper`, `--bull`, `--bear`, `--graphite-1…5`, `--tape`, plus type / spacing / radius / shadow tokens.
- `assets/` — brand assets. **Copy out, never redraw.** Includes the horizontal logo (light + dark), the 512×512 candle-mark, and favicons.
- `preview/` — small specimen cards for every token, color, and component. Useful as living references when designing new surfaces.
- `ui_kits/marketing/` — pixel-leaning recreation of the WordPress/WPLMS marketing site (header, hero, catalogue, e-books, tools, quotes, footer). All JSX components export to `window.*` so you can compose them.
- `ui_kits/lms/` — recreation of the in-course player (header, sidebar w/ module tree, player + lesson tabs).

If creating visual artifacts (slides, mocks, throwaway prototypes, marketing pages, etc), copy the assets you need out of this skill, link `colors_and_type.css`, and create static HTML files for the user to view.

If working on production code, copy assets and read the rules in `README.md` to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (see `README.md` "Content Fundamentals" — copy must be in **Brazilian Portuguese**, second-person formal ("você"), no emoji, sober/professorial tone), then act as an expert designer who outputs HTML artifacts **or** production code, depending on the need.

## Non-negotiables

- **Language:** Brazilian Portuguese for all UI copy. Loanwords (`day trade`, `swing`, `scalp`, `setup`, `stop`) stay in English, not italicised.
- **Color:** monochrome ink-on-paper. **Red and green are reserved** for bull / bear semantics — never use them for promos, "free", or generic emphasis.
- **No gradients. No emoji. No drop-shadow blur.** Hard-offset "tape" shadows (`2px 2px 0 ink`) are the elevation system.
- **Type:** ITC Eras Std (display, the wordmark font — its built-in slope is the "italic" you see), Open Sans (body), JetBrains Mono (tickers, prices, code). The full Eras ramp (Light 300 → Ultra 800) is self-hosted as woff2 in `fonts/`; Montserrat is only a fallback.
- **Icons:** Lucide is the substitute system (real site uses FontAwesome / WPLMS theme icons — flagged).
- **Logo:** never redraw. Use the PNGs in `assets/`. Pair with `tp-logo-*-white.png` on dark backgrounds.
