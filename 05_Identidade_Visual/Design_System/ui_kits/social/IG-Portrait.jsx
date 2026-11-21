// Instagram — portrait (1080×1350) feed posts.

function IgPortraitEbook() {
  return (
    <div className="post post--paper" style={{ width: 1080, height: 1350 }}>
      <div className="post__safe" style={{ padding: "80px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--solid">E-book · gratuito</span>
          <CornerMark url={false}/>
        </div>

        <div style={{
          marginTop: 60, display: "grid",
          gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", flex: 1
        }}>
          {/* "book cover" */}
          <div style={{
            background: "var(--ink)", color: "var(--paper)",
            borderRadius: 8, border: "4px solid var(--ink)",
            boxShadow: "16px 16px 0 var(--bull)",
            padding: 36, aspectRatio: "3/4",
            display: "flex", flexDirection: "column", justifyContent: "space-between"
          }}>
            <span className="post__mono" style={{ fontSize: 14, opacity: 0.6 }}>e-book / PDF</span>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 48, lineHeight: 0.95 }}>
                Padrões de Candlestick
              </div>
              <div className="post__mono" style={{ fontSize: 14, marginTop: 12, color: "var(--bull)" }}>
                edição BR · 2026
              </div>
            </div>
            <img src="../../assets/tp-logo-300x71-white.png" alt="" style={{ height: 22 }}/>
          </div>

          <div>
            <h1 className="post__title" style={{ fontSize: 90, lineHeight: 0.95 }}>
              30 padrões.<br/>
              <span className="hl-bull">Uma</span> referência.
            </h1>
            <p className="post__lead" style={{ fontSize: 22, marginTop: 22, color: "var(--graphite-1)" }}>
              Manual completo dos padrões mais comuns:
              Hammer, Engulfing, Doji, Morning Star, Three Soldiers e mais.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
              {["28 páginas", "Exemplos reais em DOLFUT", "PDF · 4,2 MB"].map(x => (
                <li key={x} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 20 }}>
                  <span style={{ color: "var(--bull)", fontWeight: 700 }}>▮</span>
                  <span style={{ color: "var(--ink)", fontWeight: 600 }}>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{
          marginTop: 48, padding: 28,
          background: "var(--ink)", color: "var(--paper)",
          borderRadius: 10,
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div>
            <div className="post__mono" style={{ fontSize: 14, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.14em" }}>
              Baixe agora · link na bio
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 40, marginTop: 6 }}>
              tradingplan.com.br/ebooks
            </div>
          </div>
          <div className="post__pill post__pill--bull" style={{ fontSize: 16 }}>Grátis</div>
        </div>
      </div>
    </div>
  );
}

function IgPortraitStat() {
  return (
    <div className="post post--ink" style={{ width: 1080, height: 1350 }}>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.18 }}>
        <CandleStrip count={20} height={400}/>
      </div>
      <div className="post__safe" style={{ padding: "80px", position: "relative" }}>
        <div className="meta-row">
          <span className="post__eyebrow" style={{ fontSize: 18, color: "rgba(247,245,240,0.6)" }}>
            Dados que ninguém te conta
          </span>
          <CornerMark inv url={false}/>
        </div>

        <h1 className="post__title" style={{
          fontSize: 84, color: "var(--paper)", marginTop: 44, lineHeight: 0.95, maxWidth: 880
        }}>
          Só <span className="hl-bull">10%</span> dos traders<br/> ganham dinheiro de forma consistente.
        </h1>

        <div style={{
          marginTop: 64,
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28
        }}>
          {[
            { n: "90%", l: "Operam sem trading plan", c: "var(--bear)" },
            { n: "62%", l: "Não medem o R:R antes da entrada", c: "var(--bear)" },
            { n: "10%", l: "Estudam, planejam, anotam.", c: "var(--bull)" },
          ].map(s => (
            <div key={s.l} className="stat-tile">
              <span className="stat-tile__n" style={{ fontSize: 100, color: s.c }}>{s.n}</span>
              <span className="stat-tile__l" style={{ fontSize: 16, color: "rgba(247,245,240,0.8)", marginTop: 8 }}>{s.l}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "auto", paddingTop: 80 }}>
          <span className="post__pill post__pill--tape" style={{ fontSize: 16 }}>
            Qual grupo você está?
          </span>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 46, color: "var(--paper)", marginTop: 18 }}>
            Aliste-se · Comunidade SST
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { IgPortraitEbook, IgPortraitStat });
