// LMS demo-page top bar (logo, breadcrumbs, search, user). This is the
// page-specific copy used by ui_kits/lms/index.html's standalone Babel
// demo — see components/LmsHeader.jsx for the real exported DS component.
function LmsHeaderDemo({ courseTitle }) {
  return (
    <header className="lms-header">
      <div className="lms-header__l">
        <img className="lms-header__logo" src="../../assets/tp-logo-300x71.png" alt="Trading Plan"/>
        <nav className="crumbs">
          <a>Cursos</a><span className="crumb-sep">/</span>
          <a>Análise técnica</a><span className="crumb-sep">/</span>
          <span className="crumb-current">{courseTitle}</span>
        </nav>
      </div>
      <div className="lms-header__r">
        <div className="lms-search">
          <i data-lucide="search"></i>
          <input placeholder="Buscar aula, módulo ou conteúdo…"/>
        </div>
        <button className="icon-btn" aria-label="Notificações"><i data-lucide="bell"></i><span className="pip"></span></button>
        <div className="lms-user">
          <span className="lms-user__avatar">DT</span>
          <div className="lms-user__meta">
            <span className="lms-user__name">Daniel Trader</span>
            <span className="lms-user__plan">Plano · SST</span>
          </div>
        </div>
      </div>
    </header>
  );
}
window.LmsHeaderDemo = LmsHeaderDemo;
