// Instagram carousel — 1080×1080 slides (cover + content + CTA).

function CarouselCover() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1080 }}>
      <div className="post__safe" style={{ padding: "72px 80px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--tape">5 erros do trader iniciante</span>
          <CornerMark inv url={false}/>
        </div>

        <h1 className="post__title" style={{ fontSize: 150, lineHeight: 0.92, marginTop: "auto", color: "var(--paper)" }}>
          5 erros<br/>
          que mantêm<br/>
          você nos<br/>
          <span className="hl-bear">90%.</span>
        </h1>

        <div className="meta-row" style={{ marginTop: 50 }}>
          <span className="carousel-step" style={{ color: "rgba(247,245,240,0.7)" }}>
            ━━━━━━━ 01 / 06
          </span>
          <span className="carousel-step" style={{ color: "var(--paper)" }}>arrasta →</span>
        </div>
      </div>
    </div>
  );
}

function CarouselContent() {
  return (
    <div className="post post--paper" style={{ width: 1080, height: 1080 }}>
      <div className="post__safe" style={{ padding: "72px 80px" }}>
        <div className="meta-row">
          <span className="post__mono" style={{ fontSize: 18, color: "var(--graphite-2)" }}>
            5 erros do trader iniciante
          </span>
          <CornerMark url={false}/>
        </div>

        <div style={{ display: "flex", gap: 32, marginTop: 36 }}>
          <span className="post__title" style={{ fontSize: 220, lineHeight: 0.85, color: "var(--bull)" }}>03</span>
          <div>
            <h2 className="post__title" style={{ fontSize: 70, marginTop: 14 }}>
              Operar sem<br/>diário de trades.
            </h2>
          </div>
        </div>

        <div style={{ marginTop: 32, padding: 28, background: "var(--paper-pure)", border: "3px solid var(--ink)", borderRadius: 10 }}>
          <p className="post__lead" style={{ fontSize: 24, color: "var(--ink)" }}>
            Sem um registro escrito do <strong>porquê</strong> de cada trade,
            você repete os mesmos erros sem perceber. Você não consegue corrigir
            o que não consegue medir.
          </p>
        </div>

        <div style={{ marginTop: 30, padding: "20px 26px", background: "var(--ink)", color: "var(--paper)", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="post__mono" style={{ fontSize: 16, color: "rgba(247,245,240,0.6)" }}>O que fazer:</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26 }}>
            Anote entrada, stop, alvo, motivo e <span style={{color:"var(--bull)"}}>resultado.</span>
          </span>
        </div>

        <div className="meta-row" style={{ marginTop: "auto" }}>
          <span className="carousel-step" style={{ color: "var(--ink)" }}>━━━ ●━━━━ 04 / 06</span>
          <span className="carousel-step" style={{ color: "var(--ink)" }}>arrasta →</span>
        </div>
      </div>
    </div>
  );
}

function CarouselCTA() {
  return (
    <div className="post post--bull" style={{ width: 1080, height: 1080 }}>
      <div className="post__safe" style={{ padding: "80px" }}>
        <div className="meta-row">
          <span className="post__pill" style={{ borderColor: "var(--ink)", background: "var(--ink)", color: "var(--paper)" }}>
            06 · final
          </span>
          <CornerMark url={false}/>
        </div>

        <h1 className="post__title" style={{ fontSize: 140, lineHeight: 0.95, marginTop: "auto" }}>
          Quer fazer<br/>
          <span style={{ background: "var(--ink)", color: "var(--bull)", padding: "0 18px" }}>parte dos 10%?</span>
        </h1>

        <p className="post__lead" style={{ fontSize: 26, color: "var(--ink)", marginTop: 28, maxWidth: 880 }}>
          O <strong>Mapa do Trade</strong> tem 38 aulas, é guiado por traders profissionais e está aberto agora.
        </p>

        <div style={{
          marginTop: 50, padding: 32,
          background: "var(--ink)", color: "var(--paper)",
          borderRadius: 10,
          display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <div>
            <div className="post__mono" style={{ fontSize: 16, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.14em" }}>
              link na bio
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 44, marginTop: 4 }}>
              tradingplan.com.br
            </div>
          </div>
          <div className="post__pill" style={{ background: "var(--bull)", color: "var(--ink)", borderColor: "var(--paper)", fontSize: 18 }}>
            Aliste-se →
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CarouselCover, CarouselContent, CarouselCTA });
