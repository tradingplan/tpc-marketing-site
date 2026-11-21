// Marketing — site header / nav. Real exported DS component (mirrors the
// ui_kits/marketing/Header.jsx demo page markup 1:1, adjusted asset paths).
export function MktHeader() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="mkt-header">
      <div className="mkt-header__inner">
        <a href="#" className="mkt-header__logo">
          <img src="../assets/tp-logo-300x71.png" alt="Trading Plan" />
        </a>
        <nav className="mkt-nav">
          <a href="#cursos">Cursos & Treinamentos</a>
          <a href="#ebooks">E-books</a>
          <a href="#ferramentas">Ferramentas</a>
          <a href="#blog">Blog</a>
          <a href="#sobre">Quem Somos</a>
        </nav>
        <div className="mkt-header__cta">
          <a href="#" className="link">Entrar</a>
          <button className="btn btn--primary">Aliste-se</button>
        </div>
        <button className="mkt-header__burger" onClick={() => setOpen(!open)} aria-label="Menu">
          <i data-lucide="menu"></i>
        </button>
      </div>
      <_TickerStrip />
    </header>
  );
}

function _TickerStrip() {
  const items = [
    { sym: "DOLFUT", px: "5.182,50", d: "+0,42%", dir: "up" },
    { sym: "WINFUT", px: "137.420",  d: "-1,18%", dir: "dn" },
    { sym: "IBOV",   px: "128.940",  d: "+0,21%", dir: "up" },
    { sym: "PETR4",  px: "38,21",    d: "+0,08%", dir: "up" },
    { sym: "VALE3",  px: "62,77",    d: "-0,55%", dir: "dn" },
    { sym: "BTC",    px: "97.420",   d: "+2,11%", dir: "up" },
    { sym: "EURUSD", px: "1,0842",   d: "-0,04%", dir: "dn" },
  ];
  return (
    <div className="ticker-strip">
      <div className="ticker-strip__inner">
        {items.concat(items).map((t, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-item__sym">{t.sym}</span>
            <span className="ticker-item__px">{t.px}</span>
            <span className={"ticker-item__d " + (t.dir === "up" ? "bull" : "bear")}>
              {t.dir === "up" ? "▲" : "▼"} {t.d}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
