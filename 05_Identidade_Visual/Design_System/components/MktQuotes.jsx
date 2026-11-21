// Marketing — pull-quote strip from notable traders. Real exported DS component.
const _quotes = [
  { q: "Em uma sequência perdedora, instintivamente opero menor e às vezes dou um tempo. É um bom hábito começar tudo de novo.", who: "Brian Gelber" },
  { q: "Alguns dos traders mais notáveis e interessantes operam visando mais do que lucro. Eles, possivelmente, o fazem também por diversão.", who: "Ed Seykota" },
  { q: "Prefiro operar para ganhar pequenos lucros e tentar erradicar as operações desvantajosas. Eu não quero assumir nenhum tipo de risco.", who: "Mark Weinstein" },
  { q: "Não personalize o mercado. O mercado não é um desafio pessoal. Ele é totalmente impessoal e não se importa se você ganha dinheiro ou não.", who: "Bruce Kovner" },
  { q: "Nós sabemos que não sabemos. Não importa qual informação você tenha, não importa o que esteja fazendo, você pode estar errado.", who: "Larry White" },
];

export function MktQuotes() {
  return (
    <section className="mkt-quotes">
      <div className="mkt-quotes__inner">
        <span className="eyebrow eyebrow--inv">Magos do Mercado</span>
        <div className="mkt-quotes__grid">
          {_quotes.map((q,i) => (
            <figure key={i} className="quote">
              <blockquote>“{q.q}”</blockquote>
              <figcaption>— {q.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
