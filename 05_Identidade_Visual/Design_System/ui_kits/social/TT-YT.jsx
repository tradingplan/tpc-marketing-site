// TikTok / YouTube Short covers (1080×1920) + YouTube thumbnails (1280×720).

function TikTokCover() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1920 }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(14,14,14,0) 0%, rgba(14,14,14,0) 40%, rgba(14,14,14,0.85) 100%)"
      }}/>
      {/* big diagonal chart in background */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 30, opacity: 0.32 }}>
        <HeroChart fg="var(--paper)" grid="rgba(247,245,240,0.18)"/>
      </div>

      <div className="post__safe" style={{ padding: "150px 80px 200px", position: "relative" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--tape" style={{ fontSize: 18 }}>
            Análise em 60s
          </span>
          <CornerMark inv url={false}/>
        </div>

        <div style={{ marginTop: "auto" }}>
          <span className="post__eyebrow" style={{ fontSize: 22, color: "var(--bull)" }}>
            #02 · Inside Bar
          </span>
          <h1 className="post__title" style={{
            fontSize: 200, lineHeight: 0.9,
            color: "var(--paper)", marginTop: 20
          }}>
            O setup<br/>
            mais <span className="hl-bull">simples</span><br/>
            de operar.
          </h1>
        </div>

        <div style={{ marginTop: 80, display: "flex", justifyContent: "center" }}>
          <div style={{
            padding: "20px 36px",
            background: "var(--paper)", color: "var(--ink)",
            border: "5px solid var(--ink)", borderRadius: 12,
            boxShadow: "10px 10px 0 var(--bull)",
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 36
          }}>
            assista até o fim →
          </div>
        </div>
      </div>
    </div>
  );
}

function YtShortCover() {
  return (
    <div className="post post--bull" style={{ width: 1080, height: 1920 }}>
      <div className="post__safe" style={{ padding: "150px 80px 200px" }}>
        <div className="meta-row">
          <span className="post__pill" style={{ borderColor: "var(--ink)", color: "var(--ink)", fontSize: 18 }}>
            Short · 0:42
          </span>
          <CornerMark url={false}/>
        </div>

        <h1 className="post__title" style={{
          fontSize: 200, lineHeight: 0.9, marginTop: 80
        }}>
          1 erro.<br/>
          R$ 1.200<br/>
          <span style={{ background: "var(--ink)", color: "var(--bull)", padding: "0 18px" }}>perdidos.</span>
        </h1>

        <div style={{ marginTop: 60, padding: "28px 32px", background: "var(--paper)", border: "5px solid var(--ink)", borderRadius: 10 }}>
          <span className="post__mono" style={{ fontSize: 18, color: "var(--graphite-2)" }}>14h21 · DOLFUT M5</span>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 38, marginTop: 6, color: "var(--ink)" }}>
            Esqueci o stop. O mercado não esquece nada.
          </div>
        </div>

        <div style={{ marginTop: "auto", display: "flex", justifyContent: "center" }}>
          <div style={{
            background: "var(--ink)", color: "var(--paper)",
            padding: "20px 38px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 32,
          }}>
            ▼ aprenda comigo
          </div>
        </div>
      </div>
    </div>
  );
}

function YtThumbLesson() {
  return (
    <div className="post post--ink" style={{ width: 1280, height: 720 }}>
      <div className="post__safe" style={{ padding: 0, position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", height: "100%" }}>
          <div style={{ padding: "40px 48px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="post__pill post__pill--bull" style={{ fontSize: 14 }}>
                Mapa do Trade · Aula 07
              </span>
              <h1 className="post__title" style={{ fontSize: 96, lineHeight: 0.92, marginTop: 22, color: "var(--paper)" }}>
                Como ler<br/>
                <span className="hl-bull">CANDLES</span><br/>
                de verdade.
              </h1>
            </div>
            <CornerMark inv url={false}/>
          </div>
          <div style={{
            background: "var(--bull)",
            borderLeft: "5px solid var(--paper)",
            position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 32
          }}>
            <div style={{ position: "absolute", inset: 20, opacity: 0.4 }}>
              <HeroChart fg="var(--ink)" grid="rgba(14,14,14,0.2)"/>
            </div>
            <div className="play-blob" style={{ background: "var(--paper)", color: "var(--ink)", borderColor: "var(--ink)" }}>
              <PlayGlyph/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function YtThumbAnalysis() {
  return (
    <div className="post post--paper" style={{ width: 1280, height: 720 }}>
      <div className="post__safe" style={{ padding: "36px 44px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--solid" style={{ fontSize: 14 }}>
            Análise · DOLFUT · 24.05
          </span>
          <CornerMark url={false}/>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 36, flex: 1, alignItems: "center", marginTop: 16 }}>
          <h1 className="post__title" style={{ fontSize: 92, lineHeight: 0.92 }}>
            O dia em que o <span className="hl-bear">dólar</span> ENGANOU todo mundo.
          </h1>
          <div style={{
            border: "4px solid var(--ink)", background: "var(--ink)", borderRadius: 10,
            padding: 24, boxShadow: "10px 10px 0 var(--bull)"
          }}>
            <HeroChart fg="var(--paper)" grid="rgba(247,245,240,0.15)"/>
            <div className="meta-row" style={{ marginTop: 14 }}>
              <span className="post__mono" style={{ fontSize: 16, color: "var(--paper)" }}>5.182,50</span>
              <span className="post__mono" style={{ fontSize: 16, color: "var(--bear)" }}>▼ -1,42%</span>
            </div>
          </div>
        </div>

        <div className="meta-row" style={{ marginTop: 18 }}>
          <span className="post__mono" style={{ fontSize: 16, color: "var(--graphite-2)" }}>
            14:22 BRT · YouTube · @tradingplan
          </span>
          <span className="post__pill" style={{ background: "var(--bear)", color: "var(--paper)", borderColor: "var(--ink)", fontSize: 13 }}>
            ● ao vivo
          </span>
        </div>
      </div>
    </div>
  );
}

function YtThumbTip() {
  return (
    <div className="post post--ink" style={{ width: 1280, height: 720 }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.18, display: "flex", alignItems: "flex-end" }}>
        <CandleStrip count={26} height={520}/>
      </div>
      <div className="post__safe" style={{ padding: "44px 56px", position: "relative" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--tape" style={{ fontSize: 14 }}>
            Dica rápida · 02:14
          </span>
          <CornerMark inv url/>
        </div>

        <h1 className="post__title" style={{ fontSize: 130, lineHeight: 0.92, color: "var(--paper)", marginTop: "auto", maxWidth: 1080 }}>
          O <span style={{ background: "var(--bull)", color: "var(--ink)", padding: "0 14px" }}>STOP</span> que SALVOU minha conta.
        </h1>

        <p className="post__lead" style={{ fontSize: 22, color: "rgba(247,245,240,0.75)", marginTop: 20, maxWidth: 920 }}>
          Como eu defino o stop antes de cada operação — método em 3 passos.
        </p>
      </div>
    </div>
  );
}

Object.assign(window, { TikTokCover, YtShortCover, YtThumbLesson, YtThumbAnalysis, YtThumbTip });
