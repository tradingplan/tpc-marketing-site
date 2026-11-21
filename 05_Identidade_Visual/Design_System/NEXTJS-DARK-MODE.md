# Dark mode no Next.js — guia de integração

Este arquivo documenta como consumir o **tema escuro** do Trading Plan Design System dentro de um app Next.js. O sistema já vem pronto pra isso — você só precisa ligar o toggle.

## Como o sistema foi construído

Todo o tema (claro e escuro) vive em **um único arquivo**: `colors_and_type.css`. Os componentes nunca usam cor "crua" (`--ink`, `--paper`, `--bull`) diretamente — eles leem **slots semânticos** (`--fg-1`, `--bg-1`, `--border-ink`, `--link`, `--stamp`...) que mudam de valor conforme o tema:

```css
/* light (padrão, dentro de :root) */
--fg-1: var(--ink);      /* texto primário = quase-preto */
--bg-1: var(--paper);    /* fundo = creme */
--stamp: var(--ink);     /* cor do "carimbo" da sombra ledger */

/* dark ([data-theme="dark"] ou .dark) */
--fg-1: var(--paper);    /* texto primário = quase-branco */
--bg-1: var(--ink);      /* fundo = a MESMA tinta preta da marca */
--stamp: var(--paper);   /* o carimbo vira giz — mesmo gesto, cor invertida */
```

A metáfora: no claro, é um **carimbo de tinta em papel** (a sombra "ledger" `2px 2px 0 var(--stamp)`). No escuro, é um **traço de giz num quadro-negro** — mesma sombra, mesma geometria, só troca a cor do offset. Nada de glow/blur nem paleta nova inventada.

O seletor cobre **as duas convenções mais comuns** de dark mode, então funciona com qualquer setup:
```css
:root[data-theme="dark"], .dark { /* ... */ }
```

## Passo 1 — Copie os arquivos pro seu projeto Next.js

```
public/fonts/ITCErasStd-*.woff2   (6 arquivos)
styles/colors_and_type.css         (renomeie/mova como preferir)
```

Importe o CSS uma vez, no nível raiz do app:

```tsx
// app/layout.tsx
import "./styles/colors_and_type.css";
```

Ajuste os caminhos dos `@font-face` em `colors_and_type.css` se você mover a pasta `fonts/` (por padrão eles apontam para `./fonts/ITCErasStd-*.woff2`, relativo ao próprio CSS).

## Passo 2 — Instale o `next-themes`

```bash
npm install next-themes
```

`next-themes` é a forma padrão de fazer dark mode manual em Next.js: evita flash de tema errado no load (FOUC), persiste a escolha do usuário, e escreve o atributo certo em `<html>` antes da hidratação.

## Passo 3 — Envolva o app com `ThemeProvider`

```tsx
// app/layout.tsx
import { ThemeProvider } from "next-themes";
import "./styles/colors_and_type.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"   // ou "class" — os dois funcionam com este CSS
          defaultTheme="light"
          enableSystem={false}     // manual apenas, por design (sem prefers-color-scheme automático)
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` no `<html>` é necessário porque o `next-themes` escreve o atributo de tema antes da hidratação do React — sem isso o React acusa um mismatch inofensivo no console.

## Passo 4 — Toggle de tema

```tsx
// components/ThemeToggle.tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null; // evita mismatch de hidratação

  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Alternar tema"
      style={{
        fontFamily: '"Open Sans", sans-serif',
        fontWeight: 700,
        fontSize: 13,
        padding: "8px 14px",
        borderRadius: "var(--r-md)",
        border: "1px solid var(--border-ink)",
        background: "var(--bg-2)",
        color: "var(--fg-1)",
        boxShadow: "var(--shadow-press)",
        cursor: "pointer",
      }}
    >
      {isDark ? "☀️ Claro" : "🌙 Escuro"}
    </button>
  );
}
```

## Passo 5 — Use os tokens nos seus componentes

Em CSS Modules, styled-components, ou inline style — sempre os **slots semânticos**, nunca os primitivos de marca:

```css
/* ✅ certo — repinta sozinho em dark mode */
.card {
  background: var(--bg-2);
  color: var(--fg-1);
  border: 1px solid var(--border-ink);
  box-shadow: var(--shadow-tape);
}

/* ❌ errado — trava no valor light, ignora o tema */
.card {
  background: var(--paper-pure);
  color: var(--ink);
}
```

Tabela de slots disponíveis:

| Slot | Light | Dark | Uso |
|---|---|---|---|
| `--fg-1` | ink | paper | texto primário |
| `--fg-2` | graphite-1 | fog-1 | texto secundário |
| `--fg-3` | graphite-2 | fog-2 | texto terciário |
| `--fg-muted` | graphite-3 | fog-3 | legendas, timestamps |
| `--bg-1` | paper | ink | fundo de página |
| `--bg-2` | paper-pure | surface-1 | cards, inputs |
| `--bg-dark` | ink | surface-2 | bloco de contraste elevado |
| `--border` | graphite-4 | edge-1 | divisores sutis |
| `--border-ink` | ink | paper | borda sólida (botões, cards) |
| `--link` / `--link-hover` | ink / bull-deep | paper / bull-bright | links |
| `--stamp` | ink | paper | cor do offset da sombra ledger |
| `--bull-deep` / `--bear-deep` | bull-deep/bear-deep | bull-bright/bear-bright | texto usando a cor semântica |
| `--bull-tint` / `--bear-tint` | tint claro sólido | wash translúcido 16% | fundo de badge/chip |

## Passo 6 — Tailwind (opcional)

Se o projeto usa Tailwind, aponte `darkMode` para a mesma estratégia e referencie as CSS vars direto (não precisa duplicar cores no `theme.extend`):

```js
// tailwind.config.js
module.exports = {
  darkMode: ["selector", '[data-theme="dark"]'], // Tailwind v3.4+/v4; use "class" se for usar attribute="class" no ThemeProvider
  theme: {
    extend: {
      colors: {
        fg: "var(--fg-1)",
        bg: "var(--bg-1)",
        // ...
      },
    },
  },
};
```

## Testando

Os cards **"Dark — Surfaces & text"**, **"Dark — Bull/Bear/Tape"**, **"Dark — Buttons, badges, cards"** e **"Dark mode — toggle demo"** (grupo *Colors*/*Components* no Design System tab) mostram os tokens já aplicados — use como referência visual de contraste antes de portar pro seu app.

## Por que manual, sem `prefers-color-scheme`

Por pedido explícito: o toggle é sempre uma escolha do usuário (`enableSystem={false}`), não segue o SO automaticamente. Se decidir mudar isso depois, é só trocar `enableSystem={false}` para `true` no `ThemeProvider` — o CSS já suporta ambos os modos sem alteração.
