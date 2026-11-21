# Redes Sociais — UI kit

Modelos prontos de posts, capas e thumbnails para a comunicação de Trading Plan Club nas principais redes. Cada artboard é renderizado em **tamanho real de exportação** dentro de um canvas que pan/zooma — clique numa miniatura no canto superior para abrir em foco e exportar.

## Formatos cobertos

| Canal | Formato | Tamanho | Variações |
|---|---|---|---|
| **Instagram** | Feed quadrado | 1080×1080 | Quote · Cheat-sheet · Promo de aula · Regra de ouro |
| **Instagram** | Feed retrato  | 1080×1350 | Lançamento de e-book · Stat ("os 10%") |
| **Instagram** | Stories / Reels cover | 1080×1920 | Dica do dia · Live countdown · Reel cover |
| **Instagram** | Carrossel (3 slides) | 1080×1080 | Capa → Conteúdo (slide 04) → CTA final |
| **Facebook** | OG / link share | 1200×630 | Curso · Blog post |
| **X.com** | Card timeline | 1600×900 | Quote · Evento ao vivo |
| **TikTok / YT Short** | Capa vertical | 1080×1920 | TikTok cover · YouTube Short cover |
| **YouTube** | Thumbnail | 1280×720 | Aula · Análise · Dica rápida |

## Arquivos

- `index.html` — composição em canvas (DesignCanvas).
- `social.css` — todos os estilos base (`post`, `post__title`, `post__pill`, `corner-mark`, `ticker-bar`, `candle-strip`, etc).
- `Atoms.jsx` — átomos compartilhados (`CandleStrip`, `HeroChart`, `CornerMark`, `FaceP`, `TickerBar`, `PlayGlyph`).
- `IG-Square.jsx` — IG quadrado (4 variações).
- `IG-Portrait.jsx` — IG retrato (2 variações).
- `IG-Story.jsx` — Stories/Reels covers (3 variações).
- `IG-Carousel.jsx` — Carrossel (3 slides).
- `FB-X.jsx` — Facebook (2) + X.com (2).
- `TT-YT.jsx` — TikTok/YT Shorts (2) + YouTube thumbnails (3).

## Sistema visual

- **Tipografia:** ITC Eras Bold para títulos (sempre), Open Sans para body, JetBrains Mono para dados numéricos, símbolos de mercado e horários.
- **Cor:**
  - Posts de educação / regras / e-book → fundo `paper` (#F7F5F0).
  - Posts de noite / promo / ao vivo → fundo `ink` (#0E0E0E).
  - Verde `bull` (#1FA938) e vermelho `bear` (#E22A22) **só** com significado direcional. Nunca cor de promo.
  - `tape` (#FFD84D) — destaque tipo marcador, usado em pílulas e highlights.
- **Logo:** o lockup horizontal aparece no canto superior direito de quase todos os posts; em fundo escuro, use `tp-logo-300x71-white.png`.
- **Motivo recorrente:** uma "candle ribbon" (faixa de candles) decora fundos e divisores; nunca como ilustração principal.
- **Sombras:** `8px 8px 0 var(--bull)` ou `12px 12px 0 var(--ink)` para "elevar" cards dentro de um post — sempre sólido, nunca blur.
- **Hierarchy:** título grande (60–200px Eras), eyebrow em UPPERCASE 0.14em letter-spacing, lead em Open Sans 18–28px, métrica em mono.

## Como exportar

Abra o canvas, clique numa miniatura para entrar em foco, depois use **⌘P / Ctrl+P → Salvar como PDF** ou clique-direito → "salvar imagem" se quiser PNG do artboard isolado. Cada artboard já está no tamanho real de exportação para a rede em questão.

## Pré-pregão diário (`daily-briefing.html`)

Template do dia-a-dia. Abre num editor com painel à esquerda + pré-visualização ao vivo (escala-para-caber). Edite qualquer campo — data, saudação, ticker de destaque (DOLFUT por padrão), 4 tickers secundários (IBOV, WINFUT, USDBRL, BTC), 3 itens de "Foco do dia", linha de leitura e CTA.

- **Sugerir dados (IA):** preenche todos os números e eventos com valores plausíveis usando o Claude — só ajustar e exportar.
- **Baixar PNG:** exporta em 1080×1920 nativo, pronto pra subir no Instagram Stories.
- **Persistência:** seus valores ficam salvos no navegador entre sessões; data e horário renovam automaticamente.

## Próximos passos sugeridos

- Adicionar arte de fotos reais nos `<FaceP/>` (placeholders de avatar/foto).
- Templates de "pré-pregão" para Stories diários com gráficos reais.
- Variantes para datas comerciais (Black Friday, fim de ano).
- Templates de "tradução" — pegar um post de Twitter/X e empacotar como carrossel de Instagram.
