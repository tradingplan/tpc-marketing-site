# My Trading Life 📊🚀
## Transformando a Jornada do Trader em um Negócio Profissional

---

### Slide 1: O Problema do Trader Moderno 📉
* **O Mito da Consistência**: A maioria dos traders falha não por falta de técnica, mas por falta de gestão e disciplina.
* **Tratando como Hobby**: Muitos operam sem um DRE real, sem contabilizar os custos de exames, plataformas e taxas.
* **O Loop das Prop Firms**: Gastos repetidos com exames (mesas proprietárias) sem clareza do retorno real sobre o capital investido.
* **Falta de Inteligência Comportamental**: Diários de trade de papel ou planilhas estáticas não cruzam a psicologia com a realidade operacional.

---

### Slide 2: A Solução: My Trading Life 💡
* **Plataforma SaaS de Business Intelligence**: Um painel executivo desenhado especificamente para traders de varejo e profissionais.
* **Foco no "Negócio" Trading**: Ferramentas que tratam o capital de risco como um empreendimento corporativo.
* **Decisões Baseadas em Dados**: Consolidação de métricas técnicas e financeiras de forma automatizada e visual.
* **Suporte Multi-Idioma**: Preparada para o mercado global com tradução nativa em Português, Inglês, Espanhol e Francês.

---

### Slide 3: Paradigma Inovador: "Career ROI" 💰
* **Camada Operacional (Técnica)**
  * Análise do PnL, Win Rate (Taxa de Acerto), Profit Factor e Expectativa Matemática.
* **Camada de Negócio (Financeira)**
  * Rastreamento de custos operacionais (exames, ativações de contas, mensalidades de softwares).
* **Fórmula do Pocket ROI (Retorno Real no Bolso)**
  * $$\text{Pocket ROI} = \frac{\text{Total de Saques} - \text{Total de Custos de Aquisição}}{\text{Total de Custos de Aquisição}} \times 100$$
  * O indicador definitivo de que o trader está sacando mais do que gastando com o ecossistema.

---

### Slide 4: Dashboard Radar (A Central de Operações) 📡
* **Visão Consolidada Multicontas**: Acompanhamento simultâneo de contas reais, simuladas, exames em curso e contas reprovadas.
* **Gráfico de Evolução Patrimonial (Estilo Profit)**: Curva de PnL acumulado dinâmica com alteração rápida de cor (verde para saldo positivo e vermelho para negativo).
* **Widgets Estratégicos**: Painel dos últimos 5 dias operados e resumo das contas ativas.
* **Contexto Macro**: Gráficos dinâmicos e feed do US500 (S&P 500) integrados.

---

### Slide 5: Importador e Parser de Trades Inteligente 📈
* **Importação Sem Atrito**: Importação de arquivos CSV/HTML exportados do **Nelogica Profit, BlackArrow, NinjaTrader e MetaTrader (MT4/MT5)**.
* **Parser Inteligente**: Filtra caracteres especiais monetários (como "R$") e corrige inconsistências de formatação.
* **Inferência de Período**: O motor identifica o horário exato da operação e classifica-o automaticamente (Manhã, Tarde ou Noite).
* **Paginação e Performance**: Carregamento eficiente das ordens paginadas e filtradas direto no banco de dados.

---

### Slide 6: Ferramentas Quantitativas: Módulo "Quanto Pro" 🧮
* **Calculadora de Tamanho de Lote**: Define o volume operacional ideal baseado no Stop Loss e no percentual máximo de risco da conta.
* **Derivativos Nacionais (B3)**: Cálculos dedicados para contratos de Dólar (DOL/WDO) e Índice (IND/WIN).
* **Ativos Internacionais**: Conversão e precificação para S&P 500 (ES/MES), Nasdaq (NQ/MNQ) e Commodities da CME (Ouro, Petróleo).
* **Preço Justo do Dólar**: Estimativa de mercado calculada via dados institucionais (variação do DXY, paridade EUR/USD, EUR/BRL e taxa FRP0).

---

### Slide 7: Monitor Comportamental (/monitor) 🧠
* **Diário Estruturado**: Registro qualitativo das emoções e decisões tomadas no pregão.
* **Auditoria de Disciplina**:
  * O trader parou após atingir a meta do dia?
  * Respeitou o limite de perda diária (Drawdown)?
  * Resistiu à tentação de "vingar-se" do mercado ou dobrar lotes?
* **Reconciliação Automática**: O sistema cruza as respostas do diário com os dados reais importados, apontando desvios e auto-sabotagem.

---

### Slide 8: Mentor de Disciplina com Inteligência Artificial 🤖
* **RAG Contextual**: O assistente lê o histórico recente de trades do usuário, as regras das contas vigentes e os diários comportamentais.
* **Conselhos sob Medida**: Aconselhamento psicológico e técnico focado nas fraquezas reais demonstradas nos dados do usuário.
* **Multi-Provider AI**: Arquitetura flexível integrada com Google Gemini, DeepSeek, OpenAI e Ollama local para fallback.
* **Rate Limiting e Custos**: Limite automático de requisições por hora para garantir viabilidade financeira da API.

---

### Slide 9: Arquitetura Técnica & Stack 🛠️
* **Frontend**: Next.js 16 (App Router + Turbopack) e React 19 para performance ultrarrápida.
* **Estilização**: Tailwind CSS v4 e Shadcn/UI (Design Premium Dark Mode).
* **Banco de Dados**: Supabase (PostgreSQL) com suporte a buscas vetoriais (pgvector) para a base RAG.
* **Estado e Cache**: Zustand para estado global local e TanStack Query para sincronização de dados com o backend.
* **Assinaturas**: Stripe Checkout & Webhooks para controle transacional do plano pago.

---

### Slide 10: Auditoria Zero-Trust e Segurança 🛡️
* **Certificação AppSec (Nota A-)**: Desenvolvido sob rígidas normas de segurança.
* **Prevenção contra IDOR**: Validação de propriedade de dados (`user_id` extraído do token de auth) em todas as rotas e Server Actions.
* **Edge Proxy (`proxy.ts`)**: Proteção de rotas protegidas em nível de infraestrutura de borda.
* **Proteção contra XSS**: Sanitização ativa com DOMPurify no componente customizado `<SafeHtml />`.
* **LGPD e GDPR**: Total controle sobre os dados do perfil e funcionalidade de exclusão total de dados com um clique.

---

### Slide 11: Modelo de Negócio SaaS e Tiers 💳
* **Plano Gratuito (Onboarding)**
  * Limite de 75 trades cadastrados e 2 contas.
  * 5 mensagens de IA por dia.
  * Indicado para experimentação de ferramentas básicas.
* **Plano Premium (Profissional)**
  * Sem limites de contas e trades.
  * Relatórios de B.I. Avançado.
  * Módulos de monitoramento comportamental `/monitor` e `/backtest` ativados.
  * Integração total com o Mentor IA sem limites diários.

---

### Slide 12: O Futuro do Trading Profissional 🚀
* **Domine Seus Dados**: "O que não pode ser medido, não pode ser gerenciado".
* **Gestão de Risco Eficiente**: Menos emoção, mais conformidade com as regras operacionais.
* **Evolução Contínua**: A unificação de análises quantitativas, comportamento humano e inteligência artificial na mesma plataforma.
* **My Trading Life**: O parceiro indispensável para traders que buscam rentabilidade a longo prazo.
