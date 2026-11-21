// Marketing — footer. Real exported DS component.
export function MktFooter() {
  return (
    <footer className="mkt-footer">
      <div className="mkt-footer__inner">
        <div className="mkt-footer__brand">
          <img src="../assets/tp-logo-300x71-white.png" alt="Trading Plan" />
          <p>
            Trading Plan Club produz, compila e disponibiliza cursos online, mentorias,
            aplicativos, e-books, folhas de cola, calendários, wallpapers e demais material
            educativo para traders sérios e aspirantes.
          </p>
        </div>
        <div className="mkt-footer__cols">
          <div>
            <h5>Cursos</h5>
            <a href="#">Mapa do Trade</a>
            <a href="#">Padrões de Candlestick</a>
            <a href="#">Price Action</a>
            <a href="#">Robôs para Trade</a>
          </div>
          <div>
            <h5>Recursos</h5>
            <a href="#">Calculadora R/R</a>
            <a href="#">Calendário Econômico</a>
            <a href="#">E-books</a>
            <a href="#">Blog</a>
          </div>
          <div>
            <h5>Comunidade</h5>
            <a href="#">SST · Discord</a>
            <a href="#">SST · Telegram</a>
            <a href="#">OgroFlix</a>
            <a href="#">Quem Somos</a>
          </div>
        </div>
      </div>
      <div className="mkt-footer__base">
        <span>© 2026 Trading Plan Club — tradingplan.com.br</span>
        <span className="mono">CNPJ 00.000.000/0000-00 · Brasília, DF</span>
      </div>
    </footer>
  );
}
