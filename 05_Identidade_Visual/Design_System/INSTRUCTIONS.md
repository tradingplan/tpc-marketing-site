# Como usar o Trading Plan Design System

Este pacote contém **todo o sistema visual** da Trading Plan Club — logos, tipografia, paleta, componentes web e modelos prontos pra redes sociais. Funciona em qualquer ambiente: navegador puro, programas de design (Penpot, Figma, Sketch, Affinity, Photoshop, Canva), ou direto em código de produção.

## O que tem aqui

```
.
├── README.md                       ← visão geral do sistema (leia primeiro)
├── SKILL.md                        ← entrada para Agent Skills / Claude Code
├── INSTRUCTIONS.md                 ← este arquivo
│
├── colors_and_type.css             ← tokens CSS de cor + tipografia (drop-in)
├── fonts/
│   └── ITCErasStd-*.woff2           ← fonte da marca (6 pesos) — instale no SO antes de tudo
├── assets/                         ← logos, favicons, marca-candle
│
├── preview/                        ← cards-amostra do sistema (tipografia, cores, botões…)
│
├── ui_kits/
│   ├── marketing/                  ← site marketing (header, hero, catálogo, footer)
│   │   └── index.html
│   ├── lms/                        ← player de curso (header, sidebar, lição)
│   │   └── index.html
│   └── social/                     ← 21 modelos de redes sociais
│       ├── index.html              ← canvas com TODOS os modelos lado-a-lado
│       ├── export.html             ← gera os 21 modelos como PNGs (zip)
│       └── daily-briefing.html     ← template de Story do pré-pregão (editável)
│
├── Trading Plan — Marketing site.html      ← versão standalone (single-file, offline)
└── Trading Plan — Pré-pregão Story.html    ← versão standalone (single-file, offline)
```

---

## Passo 0 — Instale a fonte da marca

Antes de qualquer coisa, **instale a família ITC Eras** (os arquivos `fonts/ITCErasStd-*.woff2`) no seu sistema operacional. São 6 pesos: Light, Book, Medium, Demi, Bold, Ultra.

- **macOS:** selecione os 6 `.woff2` → duplo-clique → "Instalar Fonte" no Font Book.
- **Windows:** duplo-clique no `.ttf` → botão "Instalar".
- **Linux:** copie pra `~/.fonts/` e rode `fc-cache -f`.

Sem isso, tudo cai pro fallback (Montserrat) e a tipografia perde a personalidade.

---

## Passo 1 — Veja o sistema rodando

Abra qualquer um destes arquivos em qualquer navegador (Chrome, Firefox, Safari, Edge — não precisa servidor):

| Arquivo | O que mostra |
|---|---|
| `ui_kits/social/index.html` | **Canvas** com os 21 modelos de redes sociais. Use scroll/zoom; clique em qualquer card pra abrir em foco. |
| `ui_kits/social/export.html` | Página que gera todos os PNGs em resolução nativa num **zip único** com um clique. |
| `ui_kits/social/daily-briefing.html` | **Editor interativo** do template diário de pré-pregão (Story). Edite os campos, clique "Baixar PNG". |
| `ui_kits/marketing/index.html` | Recriação do site `tradingplan.com.br`. |
| `ui_kits/lms/index.html` | Recriação do player de curso. |
| `preview/*.html` | Cards-amostra de cada token (cores, tipografia, botões, ícones…). |

---

## Passo 2 — Use os modelos em programas de design

Cada programa importa de um jeito. Comece exportando os PNGs:

**Em `ui_kits/social/export.html`, clique no botão verde** → vai baixar `trading-plan-redes-sociais.zip` com 21 arquivos PNG já no tamanho exato de cada canal (1080×1080, 1080×1920, 1280×720, etc.) + um README.

### Penpot (open-source, "open design")
1. Acesse [penpot.app](https://penpot.app) ou seu Penpot self-hosted.
2. Crie um novo arquivo. **File → Import** ou arraste o ZIP descompactado.
3. Cada PNG vira um objeto bitmap. Pra editar texto/layout, crie um **Frame** do mesmo tamanho (1080×1080, etc.) e use o PNG como referência atrás.
4. **Cores** — copie os hex do `colors_and_type.css` pra `File → Library → Colors`:
   - `#0E0E0E` Ink · `#F7F5F0` Paper · `#1FA938` Bull · `#E22A22` Bear · `#FFD84D` Tape
5. **Tipografia** — se você instalou a família Eras no SO (Passo 0), Penpot já reconhece. Adicione um Text style "Display" em ITC Eras Std Bold (e use Demi/Medium pra subtítulos).

### Figma / FigJam
1. **File → New design file** → arraste o PNG pra dentro do canvas. Cada um vira um nó imagem.
2. Pra usar como base de edição: crie um Frame com as mesmas dimensões, arraste o PNG pra dentro e bloqueie como camada de fundo.
3. Cores: **Local styles → Color** → adicione os 5 tokens da marca.
4. Tipografia: Figma usa as fontes do SO. Se Eras tá instalada, aparece no seletor de fonte.

### Sketch (macOS)
1. **File → Open** o PNG, ou arraste pra um arquivo existente.
2. Crie um Artboard do tamanho correspondente; insira o PNG e bloqueie.
3. **Document Colors** → adicione os hex da marca.

### Affinity Designer / Photo
1. **File → Place** ou arraste o PNG.
2. Use `Type Tool` com **ITC Eras Std** (do SO) pra recriar headlines.
3. **Swatches → Add palette** → coloque os 5 tokens.

### Adobe Photoshop / Illustrator
1. **File → Open** o PNG (já vem nas dimensões da rede).
2. **Window → Swatches** → New Swatch pra cada hex.
3. Em Illustrator: pra recriar como vetor, peça uma versão SVG (envie o pedido — geramos pelo HTML).

### Canva
1. **Uploads → Upload media** → solta o ZIP inteiro (ou os PNGs).
2. Cada arquivo vira um media item nos seus uploads.
3. Use os PNGs como **background** num design novo do tamanho equivalente, depois sobreponha texto editável em **ITC Eras Std** + Open Sans.

### Adobe Express / outros
Mesmo padrão: arrasta o PNG, instala a fonte, copia os hex.

---

## Passo 3 — Pra design "ao vivo" (não-PNG)

Se você quer **editar diretamente** o template e regerar:

1. Abra a pasta em qualquer editor de código (VS Code, Sublime, Atom…).
2. Os arquivos relevantes estão em `ui_kits/social/`:
   - `IG-Square.jsx`, `IG-Portrait.jsx`, `IG-Story.jsx`, `IG-Carousel.jsx`, `FB-X.jsx`, `TT-YT.jsx` — cada um define os componentes daquele canal/formato.
   - `Atoms.jsx` — átomos compartilhados (`CornerMark`, `HeroChart`, `CandleStrip`).
   - `social.css` — estilos.
3. Edite o JSX (Brazilian Portuguese, copy direto inline). Salve.
4. **Abra `ui_kits/social/index.html` no navegador** — atualiza automaticamente.
5. **Abra `ui_kits/social/export.html`** → clique em "Exportar" → ZIP atualizado com seus PNGs editados.

Sem build step, sem npm, sem nada. Tudo roda direto via Babel-no-navegador.

---

## Passo 4 — Pra time de desenvolvimento (produção)

Se você for usar o sistema em código real (React, Next.js, etc.):

1. Copie `colors_and_type.css` pro seu projeto e importe.
2. Copie a pasta `fonts/` pra `public/fonts/` (Next.js) ou equivalente. Verifique se o caminho no `@font-face` aponta certo.
3. Os componentes em `ui_kits/marketing/` e `ui_kits/lms/` são plain React — copie e adapte (eles usam `<script type="text/babel">` pra simplicidade, mas o JSX em si é válido).
4. Use os tokens CSS (`var(--ink)`, `var(--bull)`, etc.) — eles documentam o sistema todo.

Pra mais profundo, leia `README.md` (foundations, content rules, iconografia) e `SKILL.md` (entrada formal pra Agent Skills / Claude Code).

---

## Tokens de referência rápida

Pra copiar nos programas de design:

**Cores**
```
Ink (preto)      #0E0E0E
Paper (creme)    #F7F5F0
Bull (verde)     #1FA938   ← só para alta / lucro / sucesso direcional
Bear (vermelho)  #E22A22   ← só para baixa / perda / destrutivo
Tape (amarelo)   #FFD84D   ← realce tipo marcador, uso pontual
Graphite-1..5    #2A2A2A · #5A5A5A · #9C9C9C · #D6D2C9 · #ECE9E2
```

**Tipografia**
```
Display      ITC Eras Std             — Light 300 · Book 400 · Medium 500 · Demi 600 · Bold 700 · Ultra 800
Sans (body)  Open Sans 400/600/700    — corpo, lead, UI
Mono (data)  JetBrains Mono 500/700   — preços, tickers, horários, código
```

**Sombras (sempre sólidas, nunca blur)**
```
shadow-tape   2px 2px 0 #0E0E0E    — cartões "ledger"
shadow-press  1px 1px 0 #0E0E0E    — estado :active
shadow-soft   0 1px 0 #0E0E0E/10   — separadores
```

---

## Problemas comuns

**"A fonte tá saindo errada"** — instale os arquivos `fonts/ITCErasStd-*.woff2` no SO (Passo 0). Sem isso, o navegador e os programas de design caem em Montserrat.

**"Cliquei em Exportar mas o zip tá vazio"** — recarregue a página `export.html` e tente de novo. Se persistir, verifique no console do navegador (F12) se há erro de CORS — a primeira execução precisa de internet pra baixar React/Babel da CDN; depois funciona offline.

**"Posso editar o template do pré-pregão e mandar pro Penpot?"** — sim: abra `daily-briefing.html`, edite os campos, clique "Baixar PNG", importe o PNG no Penpot/Figma/etc.

**"Como mudo a paleta?"** — edite os hex em `colors_and_type.css` (as variáveis `--ink`, `--bull`, etc.). Todos os componentes e modelos refletem automaticamente.

---

## Ajuda

Se travar em qualquer passo, mande screenshot + descrição do programa que está usando. O sistema foi feito pra ser copy-paste — se não tá funcionando, é porque uma fonte ou um caminho de arquivo está fora do lugar.
