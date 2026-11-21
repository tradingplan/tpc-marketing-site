// Instagram — Stories / Reels covers (1080×1920).

function IgStoryTip() {
  return (
    <div className="post post--paper" style={{ width: 1080, height: 1920 }}>
      <div className="post__safe" style={{ padding: "180px 80px 110px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="post__pill post__pill--solid" style={{ alignSelf: "flex-start" }}>
            Dica do dia · 24.05
          </span>
          <span className="post__eyebrow" style={{ fontSize: 18, color: "var(--graphite-2)", marginTop: 8 }}>
            Trading Plan · @tradingplan_oficial
          </span>
        </div>

        <h1 className="post__title" style={{ fontSize: 160, lineHeight: 0.92, marginTop: 70 }}>
          Sem<br/>
          <span className="hl-bull">plano,</span><br/>
          sem<br/>
          <span className="hl-bear">trade.</span>
        </h1>

        <p className="post__lead" style={{ fontSize: 28, marginTop: 50, color: "var(--graphite-1)", maxWidth: 880 }}>
          Antes de abrir a posição, escreva: entrada, stop, alvo, R:R e razão
          do trade. Se faltar um, não opere.
        </p>

        <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div className="post__pill post__pill--bull" style={{ fontSize: 18 }}>
            ▲ Arraste para cima
          </div>
          <CornerMark url={false}/>
        </div>
      </div>
    </div>
  );
}

function IgStoryCountdown() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1920 }}>
      {/* large background chart */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.32, padding: 80 }}>
        <HeroChart fg="var(--paper)" grid="rgba(247,245,240,0.18)"/>
      </div>
      {/* radial protection */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 65%, rgba(14,14,14,0.0) 0%, rgba(14,14,14,0.85) 75%)" }}/>

      <div className="post__safe" style={{ padding: "150px 80px 110px", position: "relative" }}>
        <div className="meta-row">
          <span className="post__pill" style={{ borderColor: "var(--bear)", color: "var(--bear)", fontSize: 16 }}>
            ● Ao vivo · em breve
          </span>
          <CornerMark inv url={false}/>
        </div>

        <div style={{ marginTop: "auto" }}>
          <span className="post__eyebrow" style={{ fontSize: 22, color: "var(--bull)" }}>
            Morning Call · 27 de maio
          </span>
          <h1 className="post__title" style={{ fontSize: 130, lineHeight: 0.95, color: "var(--paper)", marginTop: 18 }}>
            Abertura<br/>do <span className="hl-bull">DOLFUT.</span>
          </h1>
          <p style={{ fontSize: 28, color: "rgba(247,245,240,0.7)", maxWidth: 920, marginTop: 28, lineHeight: 1.4 }}>
            Análise pré-pregão, leitura do book e cenários para a sessão.
            Apenas para alistados da Comunidade SST.
          </p>

          <div style={{ marginTop: 50, display: "flex", gap: 14 }}>
            {[["08","D"], ["12","H"], ["44","M"], ["20","S"]].map(([n,l]) => (
              <div key={l} style={{
                width: 130, padding: "18px 0",
                border: "3px solid var(--paper)", borderRadius: 8,
                textAlign: "center", background: "rgba(247,245,240,0.06)"
              }}>
                <div className="post__mono" style={{ fontSize: 56, color: "var(--paper)" }}>{n}</div>
                <div className="post__mono" style={{ fontSize: 14, color: "rgba(247,245,240,0.5)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function IgReelCover() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1920 }}>
      <div className="post__safe" style={{ padding: "150px 80px 110px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--bull" style={{ fontSize: 18 }}>
            ▶ Reel · 0:48
          </span>
          <CornerMark inv url={false}/>
        </div>

        <div style={{ marginTop: 80 }}>
          <span className="post__eyebrow" style={{ fontSize: 20, color: "rgba(247,245,240,0.6)" }}>
            Análise rápida · DOLFUT
          </span>
          <h1 className="post__title" style={{
            fontSize: 170, lineHeight: 0.9, marginTop: 20, color: "var(--paper)"
          }}>
            Por que <span className="hl-bull">vendi</span><br/>
            <span style={{ color: "var(--paper)" }}>na máxima do dia.</span>
          </h1>
        </div>

        <div style={{
          marginTop: 80, background: "var(--paper)", color: "var(--ink)",
          border: "5px solid var(--paper)", borderRadius: 12, padding: 28,
          boxShadow: "12px 12px 0 var(--bull)"
        }}>
          <HeroChart fg="var(--ink)" grid="var(--graphite-4)"/>
          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="post__mono" style={{ fontSize: 18 }}>DOLFUT · 5min · 24.05</span>
            <span className="post__mono" style={{ fontSize: 18, color: "var(--bear)" }}>▼ R:R 1:2,4</span>
          </div>
        </div>

        <div style={{ marginTop: "auto", display: "flex", justifyContent: "center" }}>
          <div className="post__pill" style={{ borderColor: "var(--paper)", color: "var(--paper)", fontSize: 18 }}>
            ▼ Veja como ▼
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { IgStoryTip, IgStoryCountdown, IgReelCover });
