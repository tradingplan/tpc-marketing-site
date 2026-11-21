# LMS — UI kit

Recreates the in-course player surface (informed by WPLMS conventions + the named programs visible on the site: _Mapa do Trade_, _Comunidade SST_, _OgroFlix · Projeto os 10%_). Three columns of chrome: a top breadcrumb header, a left sidebar with course progress and a module/lesson tree, and a main column with the player + lesson tabs.

## Files

- `index.html` — composition with mock course data (3 modules, 12 lessons).
- `Header.jsx` — top bar with logo, breadcrumb, search and user.
- `Sidebar.jsx` — course progress, modules, and lesson list with done/playing/locked states.
- `Player.jsx` — fake video player + lesson head + tabs (notes / transcript / downloads / discussion).
- `lms.css` — all LMS styles.

## Interactions

- Click any unlocked lesson in the sidebar — the player title, progress pip, and lesson body update.
- "Próxima aula" advances by one in the linear lesson list.
- Tabs (Notas / Transcrição / Material / Discussão) switch the body content.

## Notes

Player chart is a static SVG of the brand's signature candle motif, intentional so the kit doesn't depend on a real video file. Swap for an `<iframe>` / `<video>` when wiring to production.
