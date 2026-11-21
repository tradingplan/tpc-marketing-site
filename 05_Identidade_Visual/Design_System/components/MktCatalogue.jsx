// Marketing — course grid. Real exported DS component.
const _courses = [
  { kind: "Curso",      title: "Mapa do Trade",                    by: "Equipe TP",       meta: "12 módulos · 38 aulas",    badge: null },
  { kind: "Curso",      title: "Padrões de Candlestick",           by: "Marcos Moore",    meta: "Análise técnica · 18 aulas", badge: "Popular" },
  { kind: "Comunidade", title: "Comunidade SST · Special Squad",   by: "Trading Plan",    meta: "Gratuito · Discord + Telegram", badge: "Novo" },
  { kind: "Mentoria",   title: "OgroFlix — Projeto os 10%",        by: "André Machado",   meta: "Sala ao vivo · Morning Call", badge: null },
  { kind: "Curso",      title: "Price Action — fundamentos",       by: "Eduardo Becker",  meta: "Gratuito · 12 aulas",      badge: null },
  { kind: "Curso",      title: "Robôs para Trade",                 by: "Caio Sasaki",     meta: "Automação · 9 aulas",      badge: null },
];

export function MktCatalogue() {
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
        {_courses.map((c,i) => <_CourseCard key={i} {...c}/>)}
      </div>
    </section>
  );
}

function _CourseCard({kind, title, by, meta, badge}) {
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
