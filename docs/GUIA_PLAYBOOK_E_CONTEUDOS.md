# Guia do Playbook Interativo — TradingPlan Club

Documentação operacional para utilizar o **Playbook Central de Marketing** (`index.html`), editar copies no navegador, publicar alterações em servidor PHP (Hostinger) e adicionar novos conteúdos ou campanhas.

---

## 1. Estrutura do Sistema

```text
tpc-marketing/
├── index.html                                    # Painel Central (paleta, produtos, campanhas, agenda 30d)
├── salvar.php                                    # Conector PHP opcional para publicação direta em servidor
├── docs/
│   └── GUIA_PLAYBOOK_E_CONTEUDOS.md              # Este guia
└── 01_Calendario_Editorial/
    └── Planejamento_Campanhas/
        ├── _shared/
        │   ├── playbook.css                      # Estilos Ledger (Ink/Paper) alinhados ao Design System
        │   └── playbook.js                       # Cópia, abas, checklists, tema e Modo Revisor
        ├── cp-_template/                         # Template-base para novas campanhas
        ├── cp-ecossistema-30d/                   # Ecossistema TPC, Calendário 30 Dias e MyTrading.Life
        ├── cp-trading-mindset/                   # Trading Mindset & Discipline (Trader PRO + 20 Setups)
        ├── cp-tarot-trader/                      # Tarot Trader (22 Arcanos, IG e WhatsApp)
        ├── cp-market-wizards/                    # Acervo Market Wizards (20 Temas + Compliance)
        └── cp-educativos-quant/                  # Carrosséis Educativos, MyQuant Trader e Guia Futuros
```

---

## 2. Como Usar o Playbook no Dia a Dia

### 2.1 Uso Local (100% Offline)
- Abra o arquivo `index.html` na raiz do repositório diretamente no navegador (duplo clique).
- Todas as fontes locais (`ITC Eras Std`), logotipos e estilos funcionam sem necessidade de internet ou servidor.

### 2.2 Recursos da Interface
- **Paleta Oficial (Painel Central):** clique em qualquer cor para copiar o código hexadecimal (`#0E0E0E`, `#F7F5F0`, `#1FA938`, `#E22A22`, `#FFD84D`, etc.).
- **Botão `Copiar`:** presente em todos os blocos de slides, legendas, roteiros e scripts de WhatsApp.
- **Abas de Campanha:** organizam estratégia, copies, roteiros e checklists dentro de cada `cp-*/index.html`.
- **Checklists Persistentes:** o estado marcado nas caixas de seleção e na Agenda de 30 Dias é salvo automaticamente no `localStorage` do navegador.
- **Tema Claro / Escuro:** alterna entre o padrão *Ink-on-Paper* e o modo escuro (*Chalk on Blackboard*) definido no Design System.

### 2.3 Modo Revisor (`Editar Textos`)
1. Dentro de qualquer campanha, clique em **Editar Textos** na barra superior.
2. Os blocos editáveis (`data-editable`) ficarão destacados com borda tracejada; clique e edite diretamente na tela.
3. As alterações são salvas automaticamente no `localStorage` (uma barra amarela `--tape` à esquerda indica blocos modificados).
4. Para gravar definitivamente:
   - **Uso offline (`file://`):** clique em **Baixar HTML** e substitua o `index.html` na pasta da campanha.
   - **Uso em servidor (`http://` / `https://`):** clique em **Publicar** (botão exibido automaticamente ao lado de *Baixar HTML*).
5. Para descartar alterações locais não publicadas, clique em **Restaurar**.

---

## 3. Publicação em Servidor (Hostinger / PHP)

O arquivo `salvar.php` na raiz permite gravar edições de qualquer campanha `cp-*` direto no servidor sem FTP.

- **Senha padrão:** `tpc2026`.
- **Recomendação de produção:** defina a variável de ambiente `TPC_EDITOR_PIN` no painel da hospedagem (hPanel) ou altere `$DEFAULT_PIN` em `salvar.php`.
- **Segurança:** o script valida a sessão (`$_SESSION`), restringe a escrita exclusivamente a `01_Calendario_Editorial/Planejamento_Campanhas/cp-*/index.html`, bloqueia escrita em `cp-_template` e realiza gravação atômica via arquivo temporário.

---

## 4. Como Adicionar Novos Conteúdos em uma Campanha Existente

### Opção A — Pelo Navegador (Sem Código)
1. Abra a campanha desejada e ative **Editar Textos**.
2. Edite ou expanda o texto dentro de qualquer bloco existente.
3. Clique em **Baixar HTML** (ou **Publicar** no servidor).

### Opção B — Adicionando Novos Blocos ou Abas no HTML
1. Abra o `index.html` da campanha em seu editor de código.
2. Para adicionar um novo carrossel, legenda ou roteiro dentro de uma aba (`<section class="tpc-tab-panel">`), duplique a estrutura abaixo garantindo um `id` e um `data-editable` únicos:

```html
<div class="tpc-copy-box">
  <div class="tpc-copy-head">
    <div class="tpc-copy-meta">
      <span class="tpc-pill">Formato</span>
      <span class="tpc-copy-title">Título do Novo Conteúdo</span>
    </div>
    <button type="button" class="tpc-btn tpc-btn-sm" onclick="copyTextFrom(this, 'novo-bloco-01')">Copiar</button>
  </div>
  <div id="novo-bloco-01" class="tpc-copy-body" data-editable="novo-bloco-01">Conteúdo aqui...</div>
</div>
```

3. Para adicionar uma nova aba na campanha:
   - Crie um botão em `<nav class="tpc-tabs">` com `data-tab-target="tab-nova"`.
   - Crie uma `<section id="tab-nova" class="tpc-tab-panel">` correspondente dentro de `<main class="tpc-main" data-tab-group>`.
4. Os botões de cópia, troca de abas e edição funcionam automaticamente via `_shared/playbook.js`.

---

## 5. Como Criar uma Nova Campanha (`cp-*`)

1. **Duplique a pasta modelo:** copie `01_Calendario_Editorial/Planejamento_Campanhas/cp-_template/` e renomeie para `cp-<nome-da-campanha>/` (use apenas letras minúsculas, números e hífen, ex.: `cp-price-action-master/`).
2. **Configure o identificador único:** no `index.html` da nova pasta, altere `data-campaign-id="template"` na tag `<body>` para `<nome-da-campanha>` (ex.: `data-campaign-id="price-action-master"`). Isso garante:
   - Isolamento do `localStorage` (edições e checklists não colidem com outras campanhas).
   - Compatibilidade automática com o `salvar.php` (`cp-` + `data-campaign-id`).
3. **Atualize os metadados e conteúdos:** ajuste `<title>`, cabeçalho (`.tpc-brand-eyebrow` e `.tpc-brand-title`), rodapé e abas.
4. **Adicione o card no Painel Central:** abra o `index.html` raiz e insira um novo `<article class="tpc-card">` na grade *Campanhas Ativas* apontando para `./01_Calendario_Editorial/Planejamento_Campanhas/cp-<nome-da-campanha>/index.html`.
5. **Documente:** atualize o `README.md` da nova pasta e a tabela do `README.md` raiz.

---

## 6. Padrões Obrigatórios (Design System e Compliance)

Ao criar ou revisar conteúdos no Playbook, respeite sempre:

- **Linguagem:** português brasileiro formal ("você"), tom técnico, sóbrio e educativo.
- **Sem promessas financeiras:** nunca prometer rentabilidade, ganhos garantidos ou aprovação em mesas proprietárias.
- **Sem emojis e sem gradientes:** manter a estética *Ledger* monocromática (`#0E0E0E` / `#F7F5F0`).
- **Semântica Bull/Bear:** usar `.tpc-pill-bull` (`#1FA938`) e `.tpc-pill-bear` (`#E22A22`) apenas para métricas, conceitos de alta/baixa ou indicadores de prioridade/risco.
- **Tarot Trader:** comunicar apenas como ferramenta de reflexão comportamental, nunca como previsão ou sinal.
- **Market Wizards:** verificar literalidade, autoria e contextualizar opiniões individuais.
