// Instagram — square (1080×1080) posts.
// Designed at real pixel size; the design canvas scales to fit.

// 1. Big quote — Magos do Mercado
function IgSquareQuote() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1080 }}>
      <div className="post__safe" style={{ padding: "72px 80px" }}>
        <div className="meta-row">
          <span className="post__eyebrow" style={{ fontSize: 18, color: "rgba(247,245,240,0.6)" }}>
            Magos do Mercado · #08
          </span>
          <CornerMark inv url={false}/>
        </div>

        <span className="quote-glyph" style={{ marginTop: 24 }}>“</span>

        <p className="post__title" style={{
          fontSize: 76, lineHeight: 1.02, color: "var(--paper)", maxWidth: 880, marginTop: -40
        }}>
          Não personalize o mercado. Ele é totalmente impessoal e não se importa se você
          ganha dinheiro <span className="hl-bull">ou não.</span>
        </p>

        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 24 }}>
          <FaceP size={92} initials="BK" inv/>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30 }}>Bruce Kovner</div>
            <div className="post__mono" style={{ fontSize: 16, color: "rgba(247,245,240,0.6)" }}>fundador · Caxton Associates</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Cheat sheet — Candlestick pattern
function IgSquareCheat() {
  return (
    <div className="post" style={{ width: 1080, height: 1080, background: "var(--paper)" }}>
      <div className="post__safe" style={{ padding: "60px 72px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--tape">Cheat sheet · 03/12</span>
          <CornerMark url={false}/>
        </div>

        <h2 className="post__title" style={{ fontSize: 92, marginTop: 24 }}>
          Pin Bar de <span className="hl-bull">reversão.</span>
        </h2>
        <p className="post__lead" style={{ fontSize: 22, marginTop: 14, color: "var(--graphite-1)", maxWidth: 760 }}>
          Corpo pequeno, pavio longo contra a tendência atual.
          Sinal de exaustão — atenção redobrada nos próximos candles.
        </p>

        <div style={{
          marginTop: 36,
          background: "var(--paper-pure)",
          border: "3px solid var(--ink)",
          borderRadius: 10,
          padding: 24,
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          alignItems: "center"
        }}>
          <svg viewBox="0 0 400 360" preserveAspectRatio="xMidYMid meet" style={{width: "100%", height: "100%"}}>
            <g stroke="#D6D2C9" strokeWidth="1" strokeDasharray="3 6">
              <line x1="0" y1="90"  x2="400" y2="90"/>
              <line x1="0" y1="180" x2="400" y2="180"/>
              <line x1="0" y1="270" x2="400" y2="270"/>
            </g>
            <g stroke="#0E0E0E" strokeWidth="4" strokeLinecap="square">
              {/* down candles */}
              <line x1="60"  y1="60"  x2="60"  y2="200"/><rect x="42"  y="80"  width="36" height="100" fill="#E22A22"/>
              <line x1="130" y1="120" x2="130" y2="260"/><rect x="112" y="140" width="36" height="100" fill="#E22A22"/>
              <line x1="200" y1="180" x2="200" y2="320"/><rect x="182" y="200" width="36" height="100" fill="#E22A22"/>
              {/* Pin bar */}
              <line x1="270" y1="80"  x2="270" y2="340"/>
              <rect x="252" y="290" width="36" height="40" fill="#1FA938"/>
              {/* recovery */}
              <line x1="340" y1="180" x2="340" y2="290"/><rect x="322" y="200" width="36" height="80" fill="#1FA938"/>
            </g>
            {/* annotation */}
            <g fontFamily="JetBrains Mono" fontSize="14" fontWeight="700" fill="#0E0E0E">
              <rect x="248" y="50" width="100" height="22" fill="#FFD84D" stroke="#0E0E0E" strokeWidth="2"/>
              <text x="298" y="65" textAnchor="middle">PIN BAR</text>
              <line x1="298" y1="72" x2="270" y2="80" stroke="#0E0E0E" strokeWidth="2"/>
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              ["1.", "Identifique a tendência prévia"],
              ["2.", "Pavio > 2× o corpo"],
              ["3.", "Confirmação no candle seguinte"],
              ["4.", "Stop atrás do pavio"],
            ].map(([n, t]) => (
              <div key={n} style={{ display: "flex", gap: 14 }}>
                <span className="post__mono" style={{fontSize: 22, color: "var(--bull)"}}>{n}</span>
                <span style={{ fontSize: 19, color: "var(--ink)", fontWeight: 600 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="meta-row" style={{marginTop: 28}}>
          <span className="post__mono" style={{fontSize: 16, color: "var(--graphite-2)"}}>cheat-sheets · padrões de candlestick · 12 cards</span>
          <span className="carousel-step" style={{color: "var(--ink)"}}>arrasta →</span>
        </div>
      </div>
    </div>
  );
}

// 3. Course / module promo — "Aliste-se"
function IgSquareCourse() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1080 }}>
      {/* candle ribbon on top */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, opacity: 0.5 }}>
        <CandleStrip count={26} height={140}/>
      </div>

      <div className="post__safe" style={{ padding: "120px 80px 80px", position: "relative" }}>
        <span className="post__pill post__pill--bull" style={{ alignSelf: "flex-start" }}>
          Mapa do Trade · Módulo 02
        </span>

        <h1 className="post__title" style={{
          fontSize: 110, color: "var(--paper)", marginTop: 36, lineHeight: 0.95
        }}>
          Candlesticks,<br/>
          <span style={{color: "var(--bull)"}}>pernas</span> e <span style={{color: "var(--bear)"}}>ciclos.</span>
        </h1>

        <p className="post__lead" style={{
          fontSize: 24, color: "rgba(247,245,240,0.7)", marginTop: 28, maxWidth: 740
        }}>
          A aula 07 está liberada. Aprenda a ler força e exaustão nos
          movimentos do preço — sem fórmulas mágicas, sem promessas.
        </p>

        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div className="post__mono" style={{ fontSize: 18, color: "rgba(247,245,240,0.55)", textTransform: "uppercase", letterSpacing: "0.14em" }}>
              Aula liberada
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 44, color: "var(--paper)", marginTop: 6 }}>
              tradingplan.com.br
            </div>
          </div>
          <CornerMark inv url={false}/>
        </div>
      </div>
    </div>
  );
}

// 4. Daily tip — "Regra de ouro"
function IgSquareRule() {
  return (
    <div className="post post--paper" style={{ width: 1080, height: 1080 }}>
      <div className="post__safe" style={{ padding: "72px 80px" }}>
        <div className="meta-row">
          <span className="post__eyebrow" style={{ fontSize: 18, color: "var(--graphite-2)" }}>
            Regra de ouro · 14/30
          </span>
          <CornerMark url={false}/>
        </div>

        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: 360, lineHeight: 0.85,
          letterSpacing: "-0.04em",
          marginTop: 30,
          color: "var(--ink)"
        }}>
          R:R
        </span>

        <h2 className="post__title" style={{ fontSize: 64, marginTop: -10, lineHeight: 1 }}>
          Nunca opere setup com<br/>
          relação <span className="hl-bull">menor que 1:2.</span>
        </h2>

        <p className="post__lead" style={{ fontSize: 20, marginTop: 20, color: "var(--graphite-1)", maxWidth: 800 }}>
          Acertar 40% das operações com R:R de 1:2 ainda é lucrativo.
          Acertar 70% com R:R de 1:0,8 não é. <strong>Faça as contas antes da entrada.</strong>
        </p>

        <div className="meta-row" style={{ marginTop: "auto" }}>
          <span className="post__mono" style={{ fontSize: 16, color: "var(--graphite-2)" }}>
            #tradingplan · #gestaoDeRisco
          </span>
          <span className="carousel-step" style={{ color: "var(--ink)" }}>arrasta →</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  IgSquareQuote, IgSquareCheat, IgSquareCourse, IgSquareRule
});
