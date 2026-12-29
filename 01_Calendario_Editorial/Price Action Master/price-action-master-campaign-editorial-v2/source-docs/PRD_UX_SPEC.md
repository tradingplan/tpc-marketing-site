# Product Requirements & UX Specification (PRD + UX Spec)
## Price Action Master — v1.1.0 (Build 18)

---

## 1. Visão e Posicionamento do Produto

O **Price Action Master** é um aplicativo educacional e terminal técnico de consulta **100% offline-first** voltado para estudantes e operadores de análise técnica clássica, **Price Action**, **Smart Money Concepts (SMC)**, **Candlesticks**, **Ondas de Elliott**, **Método Wyckoff** e **gestão de risco** nos mercados **B3 (Brasil)**, **CME Group (EUA)** e **Forex Global**.

### Pilares Não Negociáveis
1. **100% Técnico & Zero Tarot:** Foco exclusivo em análise gráfica, gestão de risco, mecânica operacional de ativos e macroeconomia. Módulos esotéricos foram removidos de forma permanente.
2. **100% Offline-First (Custo Zero de Backend):** Nenhum recurso educacional ou calculadora exige login, cadastro ou conexão com a internet. Todos os catálogos ficam embarcados localmente em JSON.
3. **Multilíngue Nativo (PT / EN / ES):** Suporte completo a **Português (`pt-BR`)**, **English (`en-US`)** e **Español (`es-419` / `es-ES`)**, com detecção automática do idioma do aparelho e troca instantânea em tempo real.
4. **Interface Sóbria de Alta Legibilidade:** Suporte consistente a *Light Mode* e *Dark Mode*, sem placeholders e com zero estouros de layout em telas estreitas (`≥ 360dp`).
5. **Finalidade Estritamente Educacional:** O aplicativo não executa ordens reais, não coleta dados financeiros pessoais e não fornece sinais ou recomendações de investimento.

---

## 2. Arquitetura de Informação & Navegação (UX)

### 2.1. Barra de Navegação Inferior (`NavBarPage`)
4 abas mestras de acesso rápido:
1. **Início (`InicioWidget`):** Hub principal com progresso/XP, carrossel de cursos em destaque, grid 3×2 de ferramentas rápidas e banners institucionais.
2. **Cursos (`CursosWidget`):** 7 disciplinas estruturadas com busca e indicador de progresso.
3. **Playbook (`EstrategiasListPage`):** 15 setups táticos operacionais com busca, filtros e checklists pré-trade.
4. **Candlesticks (`VelasJaponesasWidget`):** Atlas de 21 padrões gráficos com busca e filtros semânticos de direção.

### 2.2. Menu Lateral Universal (`AppDrawerWidget`)
Acessível via ícone hambúrguer `[ ☰ ]` em todas as telas principais:
- Início, Cursos, Playbook, Candlesticks, Guia de Ativos, Playbook de Notícias (Macro), Calculadoras, Horários de Mercado, Quizzes, Seletor de Idioma rápido (`LanguageSelectorSheet`) e Ajustes.

---

## 3. Especificação Funcional dos Módulos

| Módulo | Escopo Atual | Plano Free | Plano PRO Vitalício |
| :--- | :--- | :--- | :--- |
| **Cursos Estruturados** | 7 cursos (AT Clássica, Candlesticks, Figuras, SMC, Elliott, Wyckoff, Gestão de Risco) | 100% liberado | 100% liberado |
| **Playbook Operacional** | 15 setups táticos (guia + *"Quando Funciona / Não Funciona"* + checklist interativo + zoom) | 4 setups | Todos os **15 setups** |
| **Guia de Ativos Globais** | 7 ativos (WIN, WDO, MNQ, MES, MGC, EURUSD, XAUUSD) | 2 ativos (`WIN`, `WDO`) | Todos os **7 ativos** |
| **Playbook de Notícias (Macro)** | 6 ativos em 7 abas especializadas (WIN, EURUSD, WDO, NQ, SP500, XAUUSD) | 2 ativos (`WIN`, `EURUSD`) | Todos os **6 ativos** |
| **Atlas de Candlesticks** | 21 formações com psicologia, confirmações e filtros Alta/Baixa/Indecisão | 5 padrões essenciais | Todos os **21 padrões** |
| **Quizzes Interativos** | 57+ questões em 8 categorias com feedback explicativo e XP | 25 questões essenciais | Todas as **57+ questões** (+ *Guia de Ativos*) |
| **Calculadoras B3 / CME / Forex** | Lotes, ticks, pontos, pips e conversão de contas em **BRL**, **USD** e **EUR** | 100% liberado | 100% liberado |
| **Horários de Mercado & Killzones** | Relógio ao vivo **BRT / NY / LON**, régua 24h, DST automático e SMC Killzones | 100% liberado | 100% liberado |
| **Experiência de Anúncios** | Banner adaptativo fixo + intersticiais em momentos de conclusão (cooldown 180s) | Exibe AdMob | **100% Ad-Free** |

---

## 4. Diretrizes de UX, Acessibilidade e Localização

- **Troca de Idioma Sem Perda de Progresso:** Os IDs de cursos, módulos, lições, setups e quizzes são invariantes entre `pt`, `en` e `es`, preservando 100% do XP e histórico local ao mudar de idioma.
- **Entrada Numérica Tolerante (`RegionalFormatter`):** Calculadoras aceitam separadores decimais tanto no padrão brasileiro/europeu (`1.234,50`) quanto americano (`1,234.50`), formatando resultados em `BRL`, `USD` e `EUR`.
- **Proteção Contra Overflow:** Todo texto dinâmico traduzido em cards, chips, abas e cabeçalhos deve utilizar `Expanded`/`Flexible` com `TextOverflow.ellipsis` ou quebra controlada.
- **Gamificação Sóbria:** Apenas métricas técnicas úteis — **XP**, **nível de progresso** e **acurácia nos quizzes** (sem elementos infantis, moedas fictícias ou loot boxes).

---

## 5. Modelo Comercial & Conformidade

- **Produto IAP:** `pam_pro_lifetime` (Compra Única Não-Consumível via Google Play Billing — referência `R$ 39,90`, com preço localizado automaticamente pela Google Play Store em cada país).
- **Política de Anúncios (`AdService`):**
  - Usuários PRO nunca carregam ou visualizam anúncios.
  - Usuários Free veem um único `AdaptiveBannerAdWidget` ancorado na base da `NavBarPage` (sem banners repetidos no meio de listas).
  - Intersticiais só disparam na conclusão de ciclos (Quiz/Módulo) com trava rígida de **180 segundos (3 minutos)** e fallback silencioso offline.
