// Facebook (1200×630) and X.com (1600×900) — wide social cards.

function FbLinkShare() {
  return (
    <div className="post post--paper" style={{ width: 1200, height: 630 }}>
      <div className="post__safe" style={{ padding: "44px 56px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--solid" style={{ fontSize: 13 }}>
            Curso · análise técnica
          </span>
          <CornerMark url/>
        </div>

        <div style={{
          marginTop: 28, display: "grid",
          gridTemplateColumns: "1.3fr 1fr", gap: 40, flex: 1, alignItems: "center"
        }}>
          <div>
            <h1 className="post__title" style={{ fontSize: 68, lineHeight: 0.95 }}>
              Mapa do <span className="hl-bull">Trade.</span>
            </h1>
            <p className="post__lead" style={{ fontSize: 19, marginTop: 16, color: "var(--graphite-1)", maxWidth: 540 }}>
              38 aulas em 12 módulos. Do básico ao day trade profissional —
              guiado por traders que vivem do mercado.
            </p>
            <div style={{ marginTop: 24, display: "flex", gap: 16 }}>
              <div className="stat-tile">
                <span className="stat-tile__n" style={{ fontSize: 38, color: "var(--ink)" }}>38</span>
                <span className="stat-tile__l" style={{ fontSize: 11, color: "var(--graphite-2)" }}>aulas</span>
              </div>
              <div className="stat-tile">
                <span className="stat-tile__n" style={{ fontSize: 38, color: "var(--ink)" }}>12</span>
                <span className="stat-tile__l" style={{ fontSize: 11, color: "var(--graphite-2)" }}>módulos</span>
              </div>
              <div className="stat-tile">
                <span className="stat-tile__n" style={{ fontSize: 38, color: "var(--bull)" }}>★ 4,9</span>
                <span className="stat-tile__l" style={{ fontSize: 11, color: "var(--graphite-2)" }}>avaliação</span>
              </div>
            </div>
          </div>
          <div style={{
            border: "3px solid var(--ink)", background: "var(--ink)", borderRadius: 10,
            padding: 22, boxShadow: "10px 10px 0 var(--bull)"
          }}>
            <HeroChart fg="var(--paper)" grid="rgba(247,245,240,0.15)"/>
          </div>
        </div>
      </div>
    </div>
  );
}

function FbArticle() {
  return (
    <div className="post post--ink" style={{ width: 1200, height: 630 }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.18, display: "flex", alignItems: "flex-end" }}>
        <CandleStrip count={28} height={400}/>
      </div>
      <div className="post__safe" style={{ padding: "44px 56px", position: "relative" }}>
        <div className="meta-row">
          <span className="post__pill" style={{ borderColor: "var(--paper)", color: "var(--paper)", fontSize: 13 }}>
            Blog · educacional
          </span>
          <CornerMark inv url/>
        </div>

        <h1 className="post__title" style={{ fontSize: 82, lineHeight: 0.95, color: "var(--paper)", marginTop: "auto", maxWidth: 980 }}>
          O que é <span className="hl-bull">microestrutura</span><br/>de mercado, e por que importa.
        </h1>

        <div className="meta-row" style={{ marginTop: 24 }}>
          <span className="post__mono" style={{ fontSize: 14, color: "rgba(247,245,240,0.6)" }}>
            tradingplan.com.br/blog · 8 min de leitura
          </span>
          <span className="post__pill post__pill--bull" style={{ fontSize: 13 }}>
            Ler agora →
          </span>
        </div>
      </div>
    </div>
  );
}

function XPost() {
  return (
    <div className="post post--paper" style={{ width: 1600, height: 900 }}>
      <div className="post__safe" style={{ padding: "70px 96px" }}>
        <div className="meta-row">
          <span className="post__pill post__pill--solid">Magos do Mercado</span>
          <CornerMark url/>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 60, alignItems: "center", flex: 1 }}>
          <div>
            <span className="quote-glyph" style={{ fontSize: 200, lineHeight: 0.6 }}>“</span>
            <h2 className="post__title" style={{ fontSize: 70, marginTop: -16, lineHeight: 1, maxWidth: 920 }}>
              Não personalize o mercado. Ele é <span className="hl-bull">totalmente impessoal</span> — e não se importa se você ganha ou não.
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 30 }}>
              <FaceP size={72} initials="BK"/>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26 }}>Bruce Kovner</div>
                <div className="post__mono" style={{ fontSize: 14, color: "var(--graphite-2)" }}>fundador · Caxton Associates</div>
              </div>
            </div>
          </div>
          <div style={{
            border: "3px solid var(--ink)", background: "var(--paper-pure)", borderRadius: 12,
            padding: 28, boxShadow: "12px 12px 0 var(--ink)"
          }}>
            <HeroChart fg="var(--ink)" grid="var(--graphite-4)"/>
          </div>
        </div>
      </div>
    </div>
  );
}

function XEvent() {
  return (
    <div className="post post--ink" style={{ width: 1600, height: 900 }}>
      <div className="post__safe" style={{ padding: "70px 96px" }}>
        <div className="meta-row">
          <span className="post__pill" style={{ borderColor: "var(--bear)", color: "var(--bear)", fontSize: 16 }}>
            ● Ao vivo agora
          </span>
          <CornerMark inv url/>
        </div>

        <h1 className="post__title" style={{ fontSize: 130, lineHeight: 0.95, color: "var(--paper)", marginTop: 40 }}>
          DOLFUT rompe <span className="hl-bear">suporte</span> de 5.180.
        </h1>

        <p className="post__lead" style={{ fontSize: 28, color: "rgba(247,245,240,0.75)", marginTop: 28, maxWidth: 1180 }}>
          Próximas referências: 5.165 (mínima da semana) e 5.140 (LTA do mês).
          Acompanhe a leitura ao vivo na Comunidade SST.
        </p>

        <div style={{ marginTop: "auto" }}>
          <TickerBar
            items={[
              { sym: "DOLFUT", px: "5.178,00", d: "-1,42%", dir: "dn" },
              { sym: "WINFUT", px: "137.420",  d: "-1,18%", dir: "dn" },
              { sym: "IBOV",   px: "128.610",  d: "-0,47%", dir: "dn" },
              { sym: "USDBRL", px: "5,1791",   d: "+1,44%", dir: "up" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FbLinkShare, FbArticle, XPost, XEvent });
