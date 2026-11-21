// Shared atoms for all social posts.

function CandleStrip({ count = 22, fg = "#0E0E0E", height = 80 }) {
  // Predictable pseudo-random ish: deterministic price walk
  const candles = React.useMemo(() => {
    let y = 50; const out = [];
    for (let i = 0; i < count; i++) {
      const dir = Math.sin(i * 1.7) > 0 ? 1 : -1;
      const size = 8 + (Math.abs(Math.cos(i * 0.9)) * 28);
      const wickT = 4 + (Math.abs(Math.sin(i * 1.3)) * 10);
      const wickB = 4 + (Math.abs(Math.cos(i * 0.6)) * 10);
      const open = y;
      const close = y + dir * size;
      y = close + (Math.sin(i * 2.1) * 4);
      out.push({ open, close, wickT, wickB, dir });
    }
    return out;
  }, [count]);
  const w = 1000, h = 100;
  const step = w / count;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="candle-strip" preserveAspectRatio="none" style={{height}}>
      <g stroke={fg} strokeWidth="3" strokeLinecap="square">
        {candles.map((c, i) => {
          const cx = step * i + step/2;
          const bodyTop = Math.min(c.open, c.close);
          const bodyBot = Math.max(c.open, c.close);
          return (
            <g key={i}>
              <line x1={cx} y1={bodyTop - c.wickT} x2={cx} y2={bodyBot + c.wickB}/>
              <rect
                x={cx - step*0.32} y={bodyTop}
                width={step*0.64} height={Math.max(2, bodyBot - bodyTop)}
                fill={c.dir > 0 ? "#1FA938" : "#E22A22"}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function ChartFrame({ children, w = 800, h = 400, fg = "#F7F5F0", grid = "rgba(247,245,240,0.18)" }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart-art" preserveAspectRatio="xMidYMid meet">
      <g stroke={grid} strokeWidth="1" strokeDasharray="2 6">
        <line x1="0" y1={h*0.25} x2={w} y2={h*0.25}/>
        <line x1="0" y1={h*0.5}  x2={w} y2={h*0.5}/>
        <line x1="0" y1={h*0.75} x2={w} y2={h*0.75}/>
      </g>
      <g stroke={fg} strokeWidth="3" strokeLinecap="square">
        {children}
      </g>
    </svg>
  );
}

// Decorative big chart for hero blocks
function HeroChart({ fg = "#F7F5F0", grid }) {
  return (
    <ChartFrame fg={fg} grid={grid}>
      <line x1="60"  y1="80"  x2="60"  y2="320"/><rect x="40"  y="140" width="40" height="140" fill="#1FA938"/>
      <line x1="160" y1="50"  x2="160" y2="340"/><rect x="140" y="100" width="40" height="180" fill="#E22A22"/>
      <line x1="260" y1="120" x2="260" y2="290"/><rect x="240" y="160" width="40" height="90"  fill="#1FA938"/>
      <line x1="360" y1="100" x2="360" y2="280"/><rect x="340" y="180" width="40" height="40"  fill="#E22A22"/>
      <line x1="460" y1="60"  x2="460" y2="320"/><rect x="440" y="80"  width="40" height="180" fill="#1FA938"/>
      <line x1="560" y1="100" x2="560" y2="250"/><rect x="540" y="120" width="40" height="80"  fill="#E22A22"/>
      <line x1="660" y1="40"  x2="660" y2="240"/><rect x="640" y="60"  width="40" height="130" fill="#1FA938"/>
      <line x1="760" y1="20"  x2="760" y2="180"/><rect x="740" y="36"  width="40" height="110" fill="#1FA938"/>
    </ChartFrame>
  );
}

function CornerMark({ inv = false, url = true }) {
  return (
    <div className="corner-mark">
      <img src={inv ? "../../assets/tp-logo-300x71-white.png" : "../../assets/tp-logo-300x71.png"} alt="Trading Plan"/>
      {url && <span className="corner-mark__url">tradingplan.com.br</span>}
    </div>
  );
}

function PlayGlyph() {
  return (
    <svg className="play-blob__icon" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="6,4 20,12 6,20" fill="#0E0E0E"/>
    </svg>
  );
}

function FaceP({ size = 220, initials = "TP", inv = false, style }) {
  return (
    <div
      className={"face-placeholder" + (inv ? " face-placeholder--inv" : "")}
      style={{ width: size, height: size, fontSize: size * 0.36, ...style }}
    >{initials}</div>
  );
}

function TickerBar({ items }) {
  const defaults = [
    { sym: "DOLFUT", px: "5.182,50", d: "+0,42%", dir: "up" },
    { sym: "WINFUT", px: "137.420",  d: "-1,18%", dir: "dn" },
    { sym: "IBOV",   px: "128.940",  d: "+0,21%", dir: "up" },
    { sym: "PETR4",  px: "38,21",    d: "+0,08%", dir: "up" },
    { sym: "BTC",    px: "97.420",   d: "+2,11%", dir: "up" },
  ];
  return (
    <div className="ticker-bar">
      {(items ?? defaults).map((t, i) => (
        <span key={i} className="ticker-bar__item">
          <span>{t.sym}</span>
          <span style={{opacity:.8}}>{t.px}</span>
          <span className={t.dir === "up" ? "bull" : "bear"}>{t.dir === "up" ? "▲" : "▼"} {t.d}</span>
        </span>
      ))}
    </div>
  );
}

Object.assign(window, {
  CandleStrip, ChartFrame, HeroChart, CornerMark, PlayGlyph, FaceP, TickerBar
});
