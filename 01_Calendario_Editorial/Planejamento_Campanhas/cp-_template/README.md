# Template Base de Campanha (`cp-_template`)

Use esta pasta como ponto de partida para criar qualquer nova campanha no Playbook do TradingPlan Club.

## Como criar uma nova campanha em 3 passos

1. **Duplique a pasta `cp-_template/`** dentro de `01_Calendario_Editorial/Planejamento_Campanhas/` com o prefixo `cp-` (ex.: `cp-price-action-master/`).
2. **Edite o `index.html` da nova pasta:**
   - Altere `data-campaign-id="template"` no `<body>` para o nome da campanha (ex.: `price-action-master`) — isso isola o `localStorage` de edições e checklists.
   - Atualize `<title>`, o subtítulo e o título na barra superior e o rodapé.
   - Preencha as abas com as copies, roteiros e itens de checklist.
3. **Adicione o card no Painel Central:**
   - Inclua um novo `<article class="tpc-card">` na seção *Campanhas Ativas* de `../../../index.html` apontando para `./01_Calendario_Editorial/Planejamento_Campanhas/cp-<nome>/index.html`.
