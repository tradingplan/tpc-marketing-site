# Trading Plan — Design System

> _Pra trader sério. Pra quem quer ficar entre os 10%._

This is the design system for **Trading Plan Club** (`tradingplan.com.br`), a Brazilian trading-education brand that produces, compiles and distributes online courses, mentorships, apps, e-books, cheat sheets, calendars, wallpapers and other educational / reference material for serious and aspiring traders.

The brand sits at the intersection of **financial markets** (candlesticks, charts, ticks, P&L) and **disciplined craft** (planning, journaling, risk management). The system here should feel **focused, no-nonsense, slightly old-school terminal**, with the unmistakable red/green of a candle chart as the only real chromatic accent over a neutral monochrome base.

---

## Sources used

| Source | Type | Access |
|---|---|---|
| `logos trading plan/` (mounted local folder) | Brand assets — 11 PNG/ICO logo + favicon files at multiple sizes (300×71, 430×102, 500×60, 512×512 social profile, favicon) | Local FS, attached to this project |
| `tradingplan.com.br` (public site) | Live marketing site, blog, course catalogue, "Quem Somos" | Public web (read via search — site is WordPress + WPLMS LMS theme, indicated by the source file `466x277-trading-plan-WPLMS.png`) |

**No codebase, no Figma file** was provided. Everything below is inferred from the logo assets, the company description, and the public site copy. Visual primitives (color, type, components) are reconstructions, not extractions — see the "Caveats" section at the bottom for what you should re-confirm before shipping anything mission-critical.

---

## Products represented

Trading Plan Club is a single brand with multiple delivery surfaces, mostly hung off the main WordPress site:

1. **Marketing site** (`tradingplan.com.br`) — home, "Quem Somos", course catalogue, blog, e-book downloads.
2. **LMS / Cursos & Treinamentos** — WPLMS-powered course player with modules, lessons, progress. Hosts named programs like _Comunidade SST (Special Squad Traders)_, _OgroFlix — Projeto os 10%_, _Mapa do Trade_.
3. **Trader Tools** — risk/return calculator, pip value calculator, currency converter, economic calendar (embeds + utility pages).
4. **E-books & reference material** — downloadable PDFs (candlestick patterns, chart figures), wallpapers, calendars, cheat sheets.
5. **Community surfaces** — Discord and Telegram rooms linked from the LMS (not designed here).

The UI kit in this design system covers the **Marketing site** and the **LMS / Cursos** surface — they are the two faces of the product a designer is most likely to need.

---

## Reusable components (new)

Ten pieces from the marketing site and LMS are also published as **real, importable design-system components** — not just demo-page copies — in `components/`: `MktHeader`, `MktHero`, `MktCatalogue`, `MktEbooks`, `MktTools`, `MktQuotes`, `MktFooter`, `LmsHeader`, `LmsSidebar`, `LmsPlayer`. Each has a matching `.d.ts` (props) and a `@dsCard`-tagged preview. Load `_ds_bundle.js` and read them off `window.TradingPlanDesignSystem_15eaf8`, per the pattern in each preview's `<script>` tag. The social-template set (21 posts across Instagram/Facebook/X/TikTok/YouTube) intentionally stays as page-specific artwork rather than composable components — each post is a finished deliverable, not a UI primitive.

## Index of this folder

```
.
├── README.md                       ← you are here
├── SKILL.md                        ← Agent-Skills-compatible entry point
├── colors_and_type.css             ← CSS variables for color + typography
├── fonts/                          ← ITC Eras Std (the brand font, self-hosted woff2)
│   ├── ITCErasStd-Light.woff2      ← 300
│   ├── ITCErasStd-Book.woff2       ← 400
│   ├── ITCErasStd-Medium.woff2     ← 500
│   ├── ITCErasStd-Demi.woff2       ← 600
│   ├── ITCErasStd-Bold.woff2       ← 700 (wordmark)
│   └── ITCErasStd-Ultra.woff2      ← 800
├── assets/                         ← logos, favicons, social profile mark
│   ├── tp-logo-430x102.png         ← primary horizontal logo (dark)
│   ├── tp-logo-430x102-white.png   ← primary horizontal logo (light, for dark bg)
│   ├── tp-logo-300x71.png          ← smaller horizontal (header use)
│   ├── tp-logo-300x71-white.png
│   ├── tp-logo-website-URL-500x60-half.png   ← logo + URL lockup, dark
│   ├── tp-logo-website-URL-500x60-white.png  ← logo + URL lockup, white
│   ├── TradingPlan-Logo-430x101-webisteURL-483x60.png
│   ├── 466x277-trading-plan-WPLMS.png ← WPLMS theme card image
│   ├── perfil-social.png           ← 512×512 candlestick mark (social avatar)
│   ├── favicon-trading-plan.png
│   └── favicon.ico
├── preview/                        ← design-system cards (one per concept)
├── ui_kits/
│   ├── marketing/                  ← marketing-site UI kit (header, hero, cards, footer…)
│   └── lms/                        ← course-platform UI kit (player, sidebar, lesson list…)
└── slides/                         ← (none — no deck template was provided)
```

---

## Content Fundamentals

**Language.** Brazilian Portuguese (pt-BR). All copy, including UI labels, course titles, and CTAs, is in Portuguese — never mix English/Portuguese in chrome. Loanwords from trading culture are kept in English and **not italicised** (trade, day trade, swing trade, scalp, stop, setup, candlestick, trading plan).

**Voice.** Professorial, direct, faintly austere. The brand positions itself against "fórmulas mágicas" and "promessas milagrosas" — copy makes a point of being grounded, technical, and a little stern. Reads like a senior trader explaining a chart, not a hype-y info-product launch.

**Person.** Second person, formal-leaning ("você"), never "tu", never first-person plural ("nós") in marketing copy unless explicitly referring to the team. Imperatives are common in CTAs ("Aprenda", "Faça download", "Aliste-se").

**Tone in specific moods:**
- _Educational copy_ — neutral, declarative, lots of definitions: _"A movimentação do preço no tempo forma candlesticks. Candlesticks agrupados formam pernas. Pernas formam ciclos."_
- _Sales / CTA_ — sober promise framing: _"Não existe uma fórmula mágica… o único caminho é através do conhecimento."_
- _Community_ — slightly warmer but still adult: _"Esquadrão", "alistar-se"_, military/club metaphors.

**Casing.** Sentence case for body and most headings. **Title Case** is reserved for proper product names (Trading Plan, OgroFlix, Mapa do Trade, Comunidade SST, Projeto os 10%, Special Squad Traders). ALL-CAPS is used sparingly — eyebrow labels, module headers ("MÓDULO 1"), and inline tags.

**Punctuation & numbers.**
- Brazilian decimal: comma for decimals, period for thousands (`R$ 1.250,00`).
- Em dash with spaces for parentheticals — never two hyphens.
- Pip / point values shown in monospace where possible.

**Emoji.** **No.** Trading Plan does not use emoji in any of its marketing, course, or community-facing surfaces seen so far. The only "icons" that appear in product copy are the literal red/green candlestick glyphs of the wordmark.

**Examples lifted from the live site**, for reference (paraphrased):

- Hero: "Não é possível vencer como operador individual nos mercados financeiros sem conhecimento, sem disciplina e sem aceitar perdas com gestão de risco. Tudo isso deve estar no Trading Plan e por isso ele é essencial."
- E-book card: "Aprenda a ler o preço no gráfico para identificar oportunidades de negociação lucrativa no mercado financeiro, seja na alta ou na baixa."
- Course block: "MÓDULO 1 — Aula 01 – Introdução · Aula 02 – Tipos de Mercados · Aula 03 – Regulação de Mercado…"
- Community: "Você não paga nada para participar do Esquadrão e tem acesso aos diversos recursos valiosos da comunidade…"

When in doubt: write like a B3-instructor briefing a room of serious adults. Drop hype, keep nouns concrete, end CTAs with a verb.

---

## Visual Foundations

**Big picture.** Monochrome chassis (near-black ink on bone-white paper, plus a graphite mid-tone), broken only by the two **trading semantics**: bullish green and bearish red. The brand mark itself encodes the system — a heavy black italic wordmark next to a three-candle chart, two green and one red. Everything else inherits from that pairing.

### Color

- **Ink (`--ink`)** — `#0E0E0E`, near-black. Used for type, candlestick wicks/bodies' outline, primary buttons, logo strokes. Almost never pure `#000` — there's a hint of warmth visible in the WPLMS-rendered logos.
- **Paper (`--paper`)** — `#FFFFFF` / `#F7F5F0` for cream-paper feel on long-form. Body backgrounds.
- **Bull green (`--bull`)** — `#1FA938`. The candle body green. Used for "up" semantics, success, profit, primary CTA highlight on dark backgrounds.
- **Bear red (`--bear`)** — `#E22A22`. The candle body red. Used for "down" semantics, danger, loss, destructive actions.
- **Graphite scale** — five steps from `#0E0E0E` (ink) → `#2A2A2A` → `#5A5A5A` → `#9C9C9C` → `#D6D2C9` (rule lines) → paper. No blue-grey; the neutrals lean slightly warm so the green and red read as "candles" rather than "alerts".
- **Tape highlight (`--tape`)** — `#FFD84D`, a faint amber, used very sparingly for "watch this" callouts (eyebrow ribbons, "new lesson" pips). Optional, used like a highlighter pen.

The bull/bear colors are **semantic**, not decorative — never use red for a "promo" or green for "free", because the trader brain will read it as a directional signal. Reserve them.

### Type

- **Display / Wordmark** — **ITC Eras Std**, self-hosted across the full ramp (Light 300 · Book 400 · Medium 500 · Demi 600 · Bold 700 · Ultra 800). The wordmark uses **Bold 700**; its built-in forward slope is what makes it look italic. Use Bold/Ultra for hero numbers and slide titles, Demi/Medium for sub-display, Light/Book for large quiet display text.
- **Headings** — **ITC Eras** Demi/Bold at h1–h3, **Open Sans 700** at h4 / smaller heads. Tight tracking, generous size jumps.
- **Body** — **Open Sans** 400/600 (the WPLMS default — the brand's site already serves it). Comfortable for long-form course material.
- **Mono / numeric** — **JetBrains Mono** 500. Used for tickers, prices, R:R ratios, percentage stats, and timestamps inside any "tape" / quote / data context.

All weights are self-hosted from `fonts/ITCErasStd-*.woff2` (declared via `@font-face` in `colors_and_type.css`). Open Sans + JetBrains Mono load from Google Fonts. Montserrat remains only as a fallback in the `--font-display` stack.

### Spacing & Layout

- 4-px base grid. Token scale `0 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96` (`--sp-0` … `--sp-96`).
- Page gutter: 24 px on mobile, 48 px on tablet, 96 px on desktop.
- Max content width: 1200 px. Long-form (course lesson body) caps at 720 px.
- Long-form text uses a baseline-aligned vertical rhythm of 8 px.

### Surfaces, borders & cards

Cards are **flat**: 1-px solid `--ink` border, no drop shadow, 6 px corner radius. There is _no_ "shadow elevation system" — the brand reads as printed material, ledger pages, broker terminals. When depth is needed, it's done with a **2-px hard offset border** (think old-school broker UI / risograph), not blur. Hover lifts an offset card by reducing the offset to 1 px.

Inputs are 1-px bordered with the same ink color, with a 2-px focus ring in `--bull` for "ready" and `--bear` for "invalid". No floating labels — labels sit on the line above the field.

### Corner radii

- `--r-0: 0` — tickers, tables, tape
- `--r-sm: 4px` — chips, tags, small buttons
- `--r-md: 6px` — cards, inputs, primary buttons
- `--r-lg: 12px` — hero modules, large feature cards
- Circles only for avatars and the candlestick mark wrapper.

### Dark theme (added for Next.js consumption)

The brand's light mode is an **ink stamp pressed into cream paper** — the signature "ledger" shadow (`--shadow-tape: 2px 2px 0 var(--stamp)`) with `--stamp: var(--ink)`. Flip the paper for a blackboard and the same gesture becomes a **chalk mark**: the dark theme swaps `--stamp` to `var(--paper)` rather than inventing a new glow/blur elevation system. Bull/bear swap to the brighter tints already used in the marketing ticker strip on dark backgrounds (`--bull-bright #4FE066` / `--bear-bright #FF6359`) to hold contrast on near-black.

Activate with `data-theme="dark"` or `.dark` on `<html>` (both selectors are wired, so it works with either `next-themes` `attribute` strategy). It's a **manual-only** toggle by design — no `prefers-color-scheme` auto-switch. Full Next.js integration recipe (next-themes, ThemeProvider, toggle component, token table) lives in **`NEXTJS-DARK-MODE.md`**. Live reference cards: "Dark — Surfaces & text", "Dark — Bull/Bear/Tape", "Dark — Buttons, badges, cards", and "Dark mode — toggle demo" in the Design System tab.

This dark theme is scoped to **`colors_and_type.css` tokens only** (for reuse in the user's own Next.js apps) — the marketing site, LMS, social templates, and WordPress theme in this project intentionally stay light-only.

### Shadows / elevation

- `--shadow-tape` — `2px 2px 0 var(--ink)` — the signature "ledger" hard offset.
- `--shadow-press` — `1px 1px 0 var(--ink)` — pressed state for tape buttons.
- `--shadow-soft` — `0 1px 0 var(--ink-10)` — single hairline, used to separate sticky headers from scroll content.
- **No blur, no glow.** If you reach for a soft drop shadow, stop — use a hairline border or a hard offset instead.

### Backgrounds

- Default page background is paper (`#F7F5F0`), giving long-form pages a warm reading feel.
- Section backgrounds alternate between paper and `--ink` (full-bleed dark sections, almost like a chalkboard module — common on the home page hero and on course-promo bands).
- **No gradients.** Trading Plan never uses purple/blue gradients. The closest thing is a 1-stop overlay used over a dark photo (rgba(0,0,0,.6) → transparent) for legibility on hero imagery.
- **No repeating patterns or hand-drawn illustrations.** When pattern texture is needed (e.g. behind a price/quote pull), use a faint candlestick-grid SVG (`assets/pattern-grid.svg`) at 4% opacity.
- Photography (when used) is **warm, slightly desaturated, with a tiny film-grain feel** — photographs of traders at desks, charts on screens, never stock-illustrative or 3D-render-y.

### Motion

- Transitions are short and unfussy: 120 ms `cubic-bezier(.2,.0,.2,1)` for hover/press, 200 ms for entering surfaces, never longer.
- No bounces, no springs, no parallax. A trader watching the tape doesn't want their UI dancing.
- A single bespoke motion: the **"tick" press** — primary buttons drop their offset shadow from `2px 2px 0` → `0 0 0` on `:active` and translate by `(2px, 2px)`, mimicking a key-press on a broker DOM ladder.
- Loading states use a 2-frame "candle flip" — solid green → solid red → solid green, 600 ms cycle — only for long-running async tasks.

### Interactive states

- **Hover (links)** — underline appears with `text-underline-offset: 3px`, color unchanged.
- **Hover (buttons)** — background shifts 6% darker; shadow offset stays.
- **Press (buttons)** — see "tick" press above.
- **Focus** — 2-px solid ring in `--bull` for primary, `--ink` for neutral, `--bear` only when the focus is on an invalid input.
- **Disabled** — opacity 0.4, no pointer events, cursor `not-allowed`.

### Transparency & blur

- Used **only** for sticky chrome over scrolled content — header gets a `backdrop-filter: blur(8px)` on a `rgba(247,245,240,0.85)` background. Otherwise transparency is avoided.
- Modal scrims are flat `rgba(14,14,14,0.6)`.

### Imagery vibe

- Charts and candlesticks rendered crisp, with `--ink` axes, `--bull`/`--bear` candles, and `--graphite-3` gridlines.
- Photographs warm-balanced, slight grain, often cropped to 16:9 with a 6-px corner radius.
- Photo treatments: no duotone, no glitch, no AI-stylised filters.

---

## Iconography

**Primary system: Lucide** (CDN, `lucide.dev`). Stroke-based, 1.5–2 px stroke, square caps. It pairs cleanly with the heavy wordmark and stays out of the way of the only two real "icons" Trading Plan cares about — the green and red candle. Use at 16, 20, or 24 px. **(Substituted — Trading Plan's live WordPress site uses a mix of FontAwesome and WPLMS theme icons; we standardise on Lucide here for cleanliness. Flagged in Caveats.)**

**Brand mark glyphs:** the three-candle pictogram from `assets/perfil-social.png` (and the wordmark's right-of-text mark) is the brand's _only_ true icon. Use it whenever a logomark is needed; do not redraw it. Files: `assets/perfil-social.png` (512×512, square crop), and the inline version embedded in every `tp-logo-*.png`.

**Emoji.** Not used.

**Unicode glyphs.** Acceptable in data contexts:
- `▲` `▼` for up/down deltas (paired with `--bull`/`--bear`).
- `▮` `▯` for filled / hollow state in inline charts.
- `→` `←` for course-step affordances (preferred over chevrons drawn as SVG).
- Never use ✅ ❌ ⚠️ in UI text — they are too "consumer" for the brand.

**SVG vs raster.** All logos provided are PNG with transparency — keep them as PNG; do not vectorise by hand. For arbitrary icons in the system, use the Lucide CDN (preferred) rather than committing raw SVGs.

---

## Caveats — please review

A few decisions were made without source-of-truth access. Flagging so you can correct:

1. **Display font is correct.** The wordmark is **ITC Eras Std Bold**; the full weight ramp (Light→Ultra) is self-hosted in `fonts/` as woff2. Montserrat is only a fallback now.
2. **Hex values are inferred** from the candlestick PNGs by eye. Bull green ≈ `#1FA938`, bear red ≈ `#E22A22`. If you have brand hex codes, swap them in `colors_and_type.css` and the cards will update.
3. **No codebase / Figma** was provided, so the UI kit recreates _typical_ WPLMS + WordPress marketing-site patterns informed by what the live site shows, not the exact production CSS. Use it as a starting point, not as a pixel-perfect mirror.
4. **Icon system is substituted** — Lucide standing in for the WPLMS theme's FontAwesome + custom-icon mix.
5. **No deck template was provided**, so `slides/` is empty. If you want a Trading Plan slide template (title, comparison, chart-as-hero, big-quote, module divider), just say the word.

---

## See also

- `colors_and_type.css` — drop-in CSS variables and base type rules. Includes light + dark tokens (see "Dark theme" above).
- `NEXTJS-DARK-MODE.md` — dark mode integration recipe for Next.js apps (next-themes, ThemeProvider, toggle component, token table).
- `SKILL.md` — Agent-Skills-compatible entry point for using this design system from Claude Code.
- `preview/` — the cards you see in the Design System tab.
- `ui_kits/marketing/index.html` — interactive marketing-site recreation.
- `ui_kits/lms/index.html` — interactive course-player recreation.
