# Trading Plan — WordPress Theme

Tema de marketing do **Trading Plan Club**. Clássico em PHP, compatível com Elementor e com Gutenberg. Pensado para conviver com o **WPLMS** — o WPLMS continua nos cursos, este tema cuida apenas do site institucional (home + páginas internas + blog).

## Instalação

1. **Comprima esta pasta em .zip.** O nome do .zip pode ser qualquer um (ex: `tradingplan.zip`). O importante é que ao descompactar exista uma pasta `tradingplan/` com `style.css` direto na raiz.
2. No WP admin: **Aparência → Temas → Adicionar novo tema → Enviar tema** → selecione o .zip → **Instalar agora** → **Ativar**.
3. **(Convivência com WPLMS)** Se este site também roda WPLMS:
    - **Caminho recomendado:** instalar este tema em um WordPress **separado** (subdomínio `marketing.tradingplan.com.br`, por exemplo) e manter o WPLMS no `app.tradingplan.com.br`.
    - **Caminho alternativo:** se quiser tudo num só WP, ative este tema e mantenha as rotas do WPLMS (`/cursos`, `/lessons`) sob templates do plugin. Conflitos típicos: o WPLMS injeta seu próprio header em algumas rotas; use **Atributos da página → Modelo → "Trading Plan — Tela cheia (Elementor)"** para fugir do nosso header em páginas controladas por WPLMS.
4. Vá em **Aparência → Personalizar → Trading Plan** e escolha a variação da home (A, B, ou C), edite textos do hero, estatísticas, ticker, copyright etc.

## O que vem dentro

```
tradingplan/
├── style.css                      Cabeçalho do tema (lido pelo WP)
├── functions.php                  Setup + carrega /inc/*.php
├── theme.json                     Cores e fontes registradas no Gutenberg
├── front-page.php                 Home — chama uma das 3 variações
├── index.php / home.php           Blog (lista)
├── single.php                     Post individual
├── page.php                       Página interna (Quem Somos etc.)
├── archive.php / search.php       Arquivos e busca
├── 404.php / searchform.php / comments.php
├── header.php / footer.php        Cabeçalho e rodapé do site
│
├── page-templates/
│   └── blank.php                  Tela cheia (sem header/footer) — ideal pra Elementor
│
├── template-parts/
│   ├── content/content.php        Card de post (usado nos arquivos)
│   └── home/                      Cada peça da home (hero-a, hero-b, hero-c,
│                                   catalogue-full, catalogue-mini, ebooks,
│                                   tools-a, tools-b, blog-a, blog-b, quotes,
│                                   manifesto-b, feature-b, mentor-c,
│                                   curriculum-c, testimonials-c)
│
├── inc/
│   ├── theme-setup.php            add_theme_support(), menus, tamanhos de imagem
│   ├── enqueue.php                Carrega CSS e Lucide
│   ├── customizer.php             Painel Aparência → Personalizar → Trading Plan
│   ├── template-tags.php          Helpers (tp_brand_logo, tp_render_ticker, …)
│   ├── elementor-support.php      Theme Builder do Elementor Pro + fontes no editor
│   └── widgets.php                Áreas de widget
│
└── assets/
    ├── css/                       Tokens, marketing, variações, WP overrides, editor
    ├── fonts/                     ITC Eras Bold (.ttf)
    └── images/                    Logos (escuro / branco) + favicons + perfil
```

## Customizer (Aparência → Personalizar → Trading Plan)

- **Home — variação**: A (chalkboard), B (editorial) ou C (curriculum-led)
- **Home — textos do hero**: eyebrow, título (HTML — use `<em>` para destaque colorido), subtítulo, CTAs
- **Home — estatísticas**: 3 stats (número + rótulo)
- **Ticker do header**: liga / desliga, símbolos via filter `tp_default_tickers`
- **Rodapé**: texto institucional, copyright, linha legal (CNPJ etc.)

## Menus

Em **Aparência → Menus**, crie e atribua aos slots:

- `Menu principal (header)`
- `Rodapé — Cursos`
- `Rodapé — Recursos`
- `Rodapé — Comunidade`

Sem menus atribuídos, o tema usa fallbacks razoáveis.

## Áreas de widget

- **Blog — barra lateral** (`blog-sidebar`) — ainda não conectada por padrão no `single.php`; descomente o `get_sidebar()` se quiser usar.
- **Rodapé — coluna extra** (`footer-extra`) — idem para uma coluna extra no rodapé.

## Hooks pra customização sem fork

```php
// Substituir cursos padrão da home (variação A)
add_filter( 'tp_default_courses', function( $list ) {
    return array(
        array( 'kind' => 'Curso', 'title' => 'Meu Curso', 'by' => 'Eu', 'meta' => '...', 'badge' => null, 'url' => '/meu-curso' ),
        // ...
    );
});

// Substituir tickers
add_filter( 'tp_default_tickers', function() {
    return array(
        array( 'sym' => 'DOLFUT', 'px' => '5.200,00', 'd' => '+0,11%', 'dir' => 'up' ),
        // ...
    );
});

// Outros: tp_default_ebooks, tp_default_tools, tp_default_quotes,
//         tp_default_modules, tp_default_testimonials, tp_default_courses_mini
```

## Elementor

- O tema é compatível com Elementor (free e Pro).
- Em qualquer **Página**, escolha em "Atributos da página → Modelo" o template **"Trading Plan — Tela cheia (Elementor)"** quando quiser controle total da página, sem o header/footer do tema.
- **Elementor Pro Theme Builder**: ao ativar, o tema cede o header / footer / arquivos / single para os layouts do Theme Builder automaticamente.
- As fontes da marca (ITC Eras / Open Sans / JetBrains Mono) são carregadas no editor do Elementor para preview fiel.

## Tokens de design

Todas as cores e tipos vêm de `assets/css/colors_and_type.css`. Use os CSS custom properties em qualquer custom CSS:

```css
.minha-coisa {
    background: var(--ink);
    color: var(--paper);
    border-radius: var(--r-md);
    box-shadow: var(--shadow-tape);
}
```

Tokens principais: `--ink`, `--paper`, `--paper-pure`, `--bull`, `--bear`, `--graphite-1..5`, `--tape`, `--font-display`, `--font-sans`, `--font-mono`, `--sp-4..96`, `--r-sm/md/lg`, `--shadow-tape/press/soft`.

## Suporte

- WordPress 6.x
- PHP 7.4+
- Sem dependência de plugins (Elementor é opcional)
