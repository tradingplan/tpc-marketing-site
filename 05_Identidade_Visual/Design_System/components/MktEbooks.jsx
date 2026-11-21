// Marketing — e-book download list. Real exported DS component.
const _ebooks = [
  { title: "Trading in the Zone (edição BR)", author: "Mark Douglas",     size: "PDF · 4,2 MB", price: "R$ 49,90" },
  { title: "Padrões de Candlestick",          author: "Equipe TP",        size: "PDF · 2,8 MB", price: "Grátis" },
  { title: "Magos do Mercado",                author: "Jack D. Schwager", size: "PDF · 6,1 MB", price: "R$ 39,90" },
];

export function MktEbooks() {
  return (
    <section id="ebooks" className="mkt-section mkt-section--paper">
      <div className="mkt-section__head">
        <span className="eyebrow">Biblioteca</span>
        <h2>E-books & literatura</h2>
      </div>
      <div className="ebook-list">
        {_ebooks.map((b,i) => (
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
