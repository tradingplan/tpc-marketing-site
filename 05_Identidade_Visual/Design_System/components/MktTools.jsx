// Marketing — calculators / tools grid. Real exported DS component.
const _tools = [
  { name: "Calculadora Risco / Retorno", desc: "Avaliação abrangente de proporções e taxa de acerto.", icon: "calculator" },
  { name: "Calculadora de Pip",          desc: "Valor em dólares do pip por par e tamanho de lote.",    icon: "ruler" },
  { name: "Calendário Econômico",        desc: "Eventos do mercado financeiro mundial em tempo real.", icon: "calendar-clock" },
  { name: "Conversor de Moedas",         desc: "Câmbio de moedas e criptomoedas em tempo real.",       icon: "refresh-ccw" },
];

export function MktTools() {
  return (
    <section id="ferramentas" className="mkt-section">
      <div className="mkt-section__head">
        <span className="eyebrow">Ferramentas</span>
        <h2>Calculadoras & utilidades</h2>
      </div>
      <div className="tools-grid">
        {_tools.map((t,i) => (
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
