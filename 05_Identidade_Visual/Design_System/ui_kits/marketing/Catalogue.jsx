// Marketing — course / e-book / tool grid.
const courses = [
  { kind: "Curso",      title: "Mapa do Trade",                    by: "Equipe TP",       meta: "12 módulos · 38 aulas",    badge: null },
  { kind: "Curso",      title: "Padrões de Candlestick",           by: "Marcos Moore",    meta: "Análise técnica · 18 aulas", badge: "Popular" },
  { kind: "Comunidade", title: "Comunidade SST · Special Squad",   by: "Trading Plan",    meta: "Gratuito · Discord + Telegram", badge: "Novo" },
  { kind: "Mentoria",   title: "OgroFlix — Projeto os 10%",        by: "André Machado",   meta: "Sala ao vivo · Morning Call", badge: null },
  { kind: "Curso",      title: "Price Action — fundamentos",       by: "Eduardo Becker",  meta: "Gratuito · 12 aulas",      badge: null },
  { kind: "Curso",      title: "Robôs para Trade",                 by: "Caio Sasaki",     meta: "Automação · 9 aulas",      badge: null },
];

const ebooks = [
  { title: "Trading in the Zone (edição BR)", author: "Mark Douglas",     size: "PDF · 4,2 MB", price: "R$ 49,90" },
  { title: "Padrões de Candlestick",          author: "Equipe TP",        size: "PDF · 2,8 MB", price: "Grátis" },
  { title: "Magos do Mercado",                author: "Jack D. Schwager", size: "PDF · 6,1 MB", price: "R$ 39,90" },
];

const tools = [
  { name: "Calculadora Risco / Retorno", desc: "Avaliação abrangente de proporções e taxa de acerto.", icon: "calculator" },
  { name: "Calculadora de Pip",          desc: "Valor em dólares do pip por par e tamanho de lote.",    icon: "ruler" },
  { name: "Calendário Econômico",        desc: "Eventos do mercado financeiro mundial em tempo real.", icon: "calendar-clock" },
  { name: "Conversor de Moedas",         desc: "Câmbio de moedas e criptomoedas em tempo real.",       icon: "refresh-ccw" },
];

function MktCatalogue() {
  return (
    <section id="cursos" className="mkt-section">
      <div className="mkt-section__head">
        <span className="eyebrow">Catálogo</span>
        <h2>Cursos & Treinamentos</h2>
        <p className="mkt-section__lead">
          Livros, manuais, guias de estratégia e demais literatura para a formação e
          aperfeiçoamento de traders iniciantes e veteranos.
        </p>
      </div>
      <div className="mkt-section__filters">
        {["Todos","Day trade","Swing","Scalp","Price action","Cripto","Forex"].map((c,i) => (
          <span key={c} className={"chip " + (i===0 ? "chip--active" : "")}>{c}</span>
        ))}
      </div>
      <div className="course-grid">
        {courses.map((c,i) => <CourseCard key={i} {...c}/>)}
      </div>
    </section>
  );
}

function CourseCard({kind, title, by, meta, badge}) {
  return (
    <article className="course-card">
      {badge && <span className={"badge " + (badge === "Novo" ? "badge--tape" : "badge--ink")}>{badge}</span>}
      <span className="eyebrow">{kind}</span>
      <h3 className="course-card__title">{title}</h3>
      <div className="course-card__by">
        <span className="course-card__avatar"></span>
        <span>{by}</span>
      </div>
      <div className="course-card__meta">{meta}</div>
      <div className="course-card__cta">
        <a className="link">Ver detalhes →</a>
      </div>
    </article>
  );
}

function MktEbooks() {
  return (
    <section id="ebooks" className="mkt-section mkt-section--paper">
      <div className="mkt-section__head">
        <span className="eyebrow">Biblioteca</span>
        <h2>E-books & literatura</h2>
      </div>
      <div className="ebook-list">
        {ebooks.map((b,i) => (
          <article key={i} className="ebook-row">
            <div className="ebook-row__cover"><i data-lucide="book-open"></i></div>
            <div className="ebook-row__body">
              <h4>{b.title}</h4>
              <div className="ebook-row__meta">
                <span>{b.author}</span><span className="dot"/><span className="mono">{b.size}</span>
              </div>
            </div>
            <div className="ebook-row__price">{b.price}</div>
            <button className="btn btn--primary btn--sm">
              <i data-lucide="download" style={{width:14,height:14}}></i> Baixar
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function MktTools() {
  return (
    <section id="ferramentas" className="mkt-section">
      <div className="mkt-section__head">
        <span className="eyebrow">Ferramentas</span>
        <h2>Calculadoras & utilidades</h2>
      </div>
      <div className="tools-grid">
        {tools.map((t,i) => (
          <div key={i} className="tool-card">
            <div className="tool-card__icon"><i data-lucide={t.icon}></i></div>
            <h4>{t.name}</h4>
            <p>{t.desc}</p>
            <a className="link">Abrir ferramenta →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

window.MktCatalogue = MktCatalogue;
window.MktEbooks = MktEbooks;
window.MktTools = MktTools;
