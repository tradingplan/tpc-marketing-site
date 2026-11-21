// LMS — player area (video placeholder with controls + tabbed lesson body).
// Real exported DS component. Internal sub-pieces are prefixed with an
// underscore so they aren't picked up as separate component candidates.
export function LmsPlayer({ lesson, onNext, onPrev }) {
  const [tab, setTab] = React.useState("notes");
  return (
    <main className="lms-main">
      <div className="lms-player">
        <div className="lms-player__frame">
          <div className="lms-player__art">
            <_PlayerChartArt/>
          </div>
          <button className="lms-player__play" aria-label="Reproduzir">
            <i data-lucide="play" style={{width:36,height:36}}/>
          </button>
          <div className="lms-player__bar">
            <button className="icon-btn icon-btn--inv" aria-label="Anterior" onClick={onPrev}><i data-lucide="skip-back"/></button>
            <button className="icon-btn icon-btn--inv" aria-label="Pausar"><i data-lucide="pause"/></button>
            <button className="icon-btn icon-btn--inv" aria-label="Próximo" onClick={onNext}><i data-lucide="skip-forward"/></button>
            <div className="lms-player__time mono">04:18 / {lesson.time}</div>
            <div className="lms-player__scrub"><span style={{width: "38%"}}/></div>
            <button className="icon-btn icon-btn--inv" aria-label="Volume"><i data-lucide="volume-2"/></button>
            <button className="icon-btn icon-btn--inv" aria-label="Tela cheia"><i data-lucide="maximize"/></button>
          </div>
        </div>
      </div>

      <div className="lesson-head">
        <div>
          <span className="eyebrow">{lesson.mod}</span>
          <h1>{lesson.title}</h1>
          <div className="lesson-head__meta">
            <span><i data-lucide="user" style={{width:14,height:14}}/> {lesson.author}</span>
            <span className="dot"></span>
            <span><i data-lucide="clock" style={{width:14,height:14}}/> {lesson.time}</span>
            <span className="dot"></span>
            <span className="mono">{lesson.num}</span>
          </div>
        </div>
        <div className="lesson-head__cta">
          <button className="btn btn--sm"><i data-lucide="download" style={{width:14,height:14}}/> Material</button>
          <button className="btn btn--primary btn--sm" onClick={onNext}>Próxima aula <i data-lucide="arrow-right" style={{width:14,height:14}}/></button>
        </div>
      </div>

      <div className="lesson-tabs">
        {[
          ["notes", "Notas da aula"],
          ["transcript", "Transcrição"],
          ["downloads", "Material (3)"],
          ["discussion", "Discussão (12)"],
        ].map(([id, label]) => (
          <button key={id} className={"lesson-tab " + (tab===id?"is-active":"")} onClick={()=>setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="lesson-body">
        {tab === "notes" && <_LessonNotes/>}
        {tab === "transcript" && <p className="lesson-body__p">A movimentação do preço no tempo forma candlesticks. Candlesticks agrupados formam pernas. Pernas formam ciclos. O mercado está sempre em algum ciclo — algumas vezes, simultaneamente, em mais de um…</p>}
        {tab === "downloads" && <_LessonDownloads/>}
        {tab === "discussion" && <_LessonDiscussion/>}
      </div>
    </main>
  );
}

function _LessonNotes() {
  return (
    <article className="lesson-body__article">
      <p>
        A movimentação do preço no tempo forma <strong>candlesticks</strong>.
        Candlesticks agrupados formam <strong>pernas</strong>. Pernas formam <strong>ciclos</strong>.
        O mercado está sempre em algum ciclo — algumas vezes, simultaneamente, em mais de um.
      </p>
      <p>
        A análise de candlesticks, pernas e ciclos nos mostra a força — ou a falta dela — nos
        movimentos do preço. Movimentos fortes são, estatisticamente, improváveis de serem revertidos.
      </p>
      <h3>Pontos-chave</h3>
      <ul>
        <li>Candle de força tem corpo grande e pavios pequenos no sentido do movimento.</li>
        <li>Candle de exaustão tem corpo pequeno e pavio longo contra o movimento.</li>
        <li>Doji indica equilíbrio entre compradores e vendedores — atenção redobrada.</li>
      </ul>
      <blockquote>
        “Não personalize o mercado. O mercado não é um desafio pessoal. Ele é totalmente impessoal
        e não se importa se você ganha dinheiro ou não.”
        <cite>— Bruce Kovner</cite>
      </blockquote>
    </article>
  );
}

function _LessonDownloads() {
  const files = [
    { name: "Aula 07 — slides.pdf", size: "PDF · 1,8 MB" },
    { name: "Cheat-sheet candles.pdf", size: "PDF · 320 KB" },
    { name: "Planilha de gestão de risco.xlsx", size: "XLSX · 84 KB" },
  ];
  return (
    <ul className="downloads">
      {files.map((f,i) => (
        <li key={i} className="downloads__row">
          <i data-lucide="file-text"/>
          <span className="downloads__name">{f.name}</span>
          <span className="downloads__size mono">{f.size}</span>
          <button className="btn btn--sm"><i data-lucide="download" style={{width:14,height:14}}/> Baixar</button>
        </li>
      ))}
    </ul>
  );
}

function _LessonDiscussion() {
  const posts = [
    { who: "Marina C.", when: "há 2h", t: "Alguém pode explicar como diferenciar uma perna de continuação de uma de reversão na prática?" },
    { who: "André M.",  when: "há 1h", t: "Marina, costumo olhar o contexto do ciclo maior. Se o ciclo está em tendência, perna no sentido = continuação." },
  ];
  return (
    <ul className="discussion">
      {posts.map((p,i) => (
        <li key={i} className="discussion__post">
          <span className="discussion__avatar">{p.who.split(" ").map(x=>x[0]).join("")}</span>
          <div className="discussion__body">
            <header><strong>{p.who}</strong><span className="mono">{p.when}</span></header>
            <p>{p.t}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function _PlayerChartArt() {
  return (
    <svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg">
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="2 4">
        <line x1="0" y1="60"  x2="480" y2="60"/>
        <line x1="0" y1="140" x2="480" y2="140"/>
        <line x1="0" y1="220" x2="480" y2="220"/>
      </g>
      <g stroke="#F7F5F0" strokeWidth="2" strokeLinecap="square">
        <line x1="40"  y1="56"  x2="40"  y2="226"/><rect x="28"  y="100" width="24" height="100" fill="#1FA938"/>
        <line x1="92"  y1="36"  x2="92"  y2="236"/><rect x="80"  y="80"  width="24" height="130" fill="#E22A22"/>
        <line x1="144" y1="86"  x2="144" y2="216"/><rect x="132" y="118" width="24" height="64"  fill="#1FA938"/>
        <line x1="196" y1="70"  x2="196" y2="200"/><rect x="184" y="128" width="24" height="30"  fill="#E22A22"/>
        <line x1="248" y1="44"  x2="248" y2="226"/><rect x="236" y="60"  width="24" height="124" fill="#1FA938"/>
        <line x1="300" y1="70"  x2="300" y2="180"/><rect x="288" y="86"  width="24" height="58"  fill="#E22A22"/>
        <line x1="352" y1="30"  x2="352" y2="170"/><rect x="340" y="44"  width="24" height="94"  fill="#1FA938"/>
        <line x1="404" y1="14"  x2="404" y2="130"/><rect x="392" y="26"  width="24" height="76"  fill="#1FA938"/>
        <line x1="456" y1="28"  x2="456" y2="112"/><rect x="444" y="40"  width="24" height="44"  fill="#E22A22"/>
      </g>
    </svg>
  );
}
