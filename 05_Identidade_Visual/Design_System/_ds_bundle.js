/* @ds-bundle: {"format":3,"namespace":"TradingPlanDesignSystem_15eaf8","components":[{"name":"LmsHeader","sourcePath":"components/LmsHeader.jsx"},{"name":"LmsPlayer","sourcePath":"components/LmsPlayer.jsx"},{"name":"LmsSidebar","sourcePath":"components/LmsSidebar.jsx"},{"name":"MktCatalogue","sourcePath":"components/MktCatalogue.jsx"},{"name":"MktEbooks","sourcePath":"components/MktEbooks.jsx"},{"name":"MktFooter","sourcePath":"components/MktFooter.jsx"},{"name":"MktHeader","sourcePath":"components/MktHeader.jsx"},{"name":"MktHero","sourcePath":"components/MktHero.jsx"},{"name":"MktQuotes","sourcePath":"components/MktQuotes.jsx"},{"name":"MktTools","sourcePath":"components/MktTools.jsx"}],"sourceHashes":{"components/LmsHeader.jsx":"c2ec554f4dcf","components/LmsPlayer.jsx":"2ccb5903c9e4","components/LmsSidebar.jsx":"2eaeeba22e68","components/MktCatalogue.jsx":"440df871d23c","components/MktEbooks.jsx":"79e659212d38","components/MktFooter.jsx":"bcf766600a68","components/MktHeader.jsx":"b904b7c2712c","components/MktHero.jsx":"48d649ac40c3","components/MktQuotes.jsx":"022fb6a8a58a","components/MktTools.jsx":"c6cb8bb819c1","ui_kits/lms/LmsHeaderDemo.jsx":"6a6f41861e5e","ui_kits/lms/Player.jsx":"7e73d6277629","ui_kits/lms/Sidebar.jsx":"69cfbd5a57d5","ui_kits/marketing/Catalogue.jsx":"43f450050296","ui_kits/marketing/Footer.jsx":"27463b18ed1d","ui_kits/marketing/Header.jsx":"f05f4bd66684","ui_kits/marketing/Hero.jsx":"c955f0e893c0","ui_kits/marketing/Quotes.jsx":"d7a0ad77651d","ui_kits/social/Atoms.jsx":"da9c3ceef1ba","ui_kits/social/FB-X.jsx":"beeaf5e6917a","ui_kits/social/IG-Carousel.jsx":"62048249de7b","ui_kits/social/IG-Portrait.jsx":"2161a16855a8","ui_kits/social/IG-Square.jsx":"cf8892857b18","ui_kits/social/IG-Story.jsx":"c2a1c783c94d","ui_kits/social/TT-YT.jsx":"d18ecb934e78","ui_kits/social/design-canvas.jsx":"3b0e985041dd"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TradingPlanDesignSystem_15eaf8 = window.TradingPlanDesignSystem_15eaf8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/LmsHeader.jsx
try { (() => {
// LMS — top bar with logo, breadcrumbs, search and user. Real exported DS component.
function LmsHeader({
  courseTitle
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "lms-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-header__l"
  }, /*#__PURE__*/React.createElement("img", {
    className: "lms-header__logo",
    src: "../assets/tp-logo-300x71.png",
    alt: "Trading Plan"
  }), /*#__PURE__*/React.createElement("nav", {
    className: "crumbs"
  }, /*#__PURE__*/React.createElement("a", null, "Cursos"), /*#__PURE__*/React.createElement("span", {
    className: "crumb-sep"
  }, "/"), /*#__PURE__*/React.createElement("a", null, "An\xE1lise t\xE9cnica"), /*#__PURE__*/React.createElement("span", {
    className: "crumb-sep"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: "crumb-current"
  }, courseTitle))), /*#__PURE__*/React.createElement("div", {
    className: "lms-header__r"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-search"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "search"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Buscar aula, m\xF3dulo ou conte\xFAdo\u2026"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    "aria-label": "Notifica\xE7\xF5es"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "bell"
  }), /*#__PURE__*/React.createElement("span", {
    className: "pip"
  })), /*#__PURE__*/React.createElement("div", {
    className: "lms-user"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-user__avatar"
  }, "DT"), /*#__PURE__*/React.createElement("div", {
    className: "lms-user__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-user__name"
  }, "Daniel Trader"), /*#__PURE__*/React.createElement("span", {
    className: "lms-user__plan"
  }, "Plano \xB7 SST")))));
}
Object.assign(__ds_scope, { LmsHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/LmsHeader.jsx", error: String((e && e.message) || e) }); }

// components/LmsPlayer.jsx
try { (() => {
// LMS — player area (video placeholder with controls + tabbed lesson body).
// Real exported DS component. Internal sub-pieces are prefixed with an
// underscore so they aren't picked up as separate component candidates.
function LmsPlayer({
  lesson,
  onNext,
  onPrev
}) {
  const [tab, setTab] = React.useState("notes");
  return /*#__PURE__*/React.createElement("main", {
    className: "lms-main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-player"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-player__frame"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-player__art"
  }, /*#__PURE__*/React.createElement(_PlayerChartArt, null)), /*#__PURE__*/React.createElement("button", {
    className: "lms-player__play",
    "aria-label": "Reproduzir"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "play",
    style: {
      width: 36,
      height: 36
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "lms-player__bar"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Anterior",
    onClick: onPrev
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "skip-back"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Pausar"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "pause"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Pr\xF3ximo",
    onClick: onNext
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "skip-forward"
  })), /*#__PURE__*/React.createElement("div", {
    className: "lms-player__time mono"
  }, "04:18 / ", lesson.time), /*#__PURE__*/React.createElement("div", {
    className: "lms-player__scrub"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "38%"
    }
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Volume"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "volume-2"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Tela cheia"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "maximize"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, lesson.mod), /*#__PURE__*/React.createElement("h1", null, lesson.title), /*#__PURE__*/React.createElement("div", {
    className: "lesson-head__meta"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "user",
    style: {
      width: 14,
      height: 14
    }
  }), " ", lesson.author), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "clock",
    style: {
      width: 14,
      height: 14
    }
  }), " ", lesson.time), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, lesson.num))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-head__cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn--sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 14,
      height: 14
    }
  }), " Material"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary btn--sm",
    onClick: onNext
  }, "Pr\xF3xima aula ", /*#__PURE__*/React.createElement("i", {
    "data-lucide": "arrow-right",
    style: {
      width: 14,
      height: 14
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-tabs"
  }, [["notes", "Notas da aula"], ["transcript", "Transcrição"], ["downloads", "Material (3)"], ["discussion", "Discussão (12)"]].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: "lesson-tab " + (tab === id ? "is-active" : ""),
    onClick: () => setTab(id)
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-body"
  }, tab === "notes" && /*#__PURE__*/React.createElement(_LessonNotes, null), tab === "transcript" && /*#__PURE__*/React.createElement("p", {
    className: "lesson-body__p"
  }, "A movimenta\xE7\xE3o do pre\xE7o no tempo forma candlesticks. Candlesticks agrupados formam pernas. Pernas formam ciclos. O mercado est\xE1 sempre em algum ciclo \u2014 algumas vezes, simultaneamente, em mais de um\u2026"), tab === "downloads" && /*#__PURE__*/React.createElement(_LessonDownloads, null), tab === "discussion" && /*#__PURE__*/React.createElement(_LessonDiscussion, null)));
}
function _LessonNotes() {
  return /*#__PURE__*/React.createElement("article", {
    className: "lesson-body__article"
  }, /*#__PURE__*/React.createElement("p", null, "A movimenta\xE7\xE3o do pre\xE7o no tempo forma ", /*#__PURE__*/React.createElement("strong", null, "candlesticks"), ". Candlesticks agrupados formam ", /*#__PURE__*/React.createElement("strong", null, "pernas"), ". Pernas formam ", /*#__PURE__*/React.createElement("strong", null, "ciclos"), ". O mercado est\xE1 sempre em algum ciclo \u2014 algumas vezes, simultaneamente, em mais de um."), /*#__PURE__*/React.createElement("p", null, "A an\xE1lise de candlesticks, pernas e ciclos nos mostra a for\xE7a \u2014 ou a falta dela \u2014 nos movimentos do pre\xE7o. Movimentos fortes s\xE3o, estatisticamente, improv\xE1veis de serem revertidos."), /*#__PURE__*/React.createElement("h3", null, "Pontos-chave"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "Candle de for\xE7a tem corpo grande e pavios pequenos no sentido do movimento."), /*#__PURE__*/React.createElement("li", null, "Candle de exaust\xE3o tem corpo pequeno e pavio longo contra o movimento."), /*#__PURE__*/React.createElement("li", null, "Doji indica equil\xEDbrio entre compradores e vendedores \u2014 aten\xE7\xE3o redobrada.")), /*#__PURE__*/React.createElement("blockquote", null, "\u201CN\xE3o personalize o mercado. O mercado n\xE3o \xE9 um desafio pessoal. Ele \xE9 totalmente impessoal e n\xE3o se importa se voc\xEA ganha dinheiro ou n\xE3o.\u201D", /*#__PURE__*/React.createElement("cite", null, "\u2014 Bruce Kovner")));
}
function _LessonDownloads() {
  const files = [{
    name: "Aula 07 — slides.pdf",
    size: "PDF · 1,8 MB"
  }, {
    name: "Cheat-sheet candles.pdf",
    size: "PDF · 320 KB"
  }, {
    name: "Planilha de gestão de risco.xlsx",
    size: "XLSX · 84 KB"
  }];
  return /*#__PURE__*/React.createElement("ul", {
    className: "downloads"
  }, files.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "downloads__row"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "file-text"
  }), /*#__PURE__*/React.createElement("span", {
    className: "downloads__name"
  }, f.name), /*#__PURE__*/React.createElement("span", {
    className: "downloads__size mono"
  }, f.size), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 14,
      height: 14
    }
  }), " Baixar"))));
}
function _LessonDiscussion() {
  const posts = [{
    who: "Marina C.",
    when: "há 2h",
    t: "Alguém pode explicar como diferenciar uma perna de continuação de uma de reversão na prática?"
  }, {
    who: "André M.",
    when: "há 1h",
    t: "Marina, costumo olhar o contexto do ciclo maior. Se o ciclo está em tendência, perna no sentido = continuação."
  }];
  return /*#__PURE__*/React.createElement("ul", {
    className: "discussion"
  }, posts.map((p, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "discussion__post"
  }, /*#__PURE__*/React.createElement("span", {
    className: "discussion__avatar"
  }, p.who.split(" ").map(x => x[0]).join("")), /*#__PURE__*/React.createElement("div", {
    className: "discussion__body"
  }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("strong", null, p.who), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, p.when)), /*#__PURE__*/React.createElement("p", null, p.t)))));
}
function _PlayerChartArt() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 480 280",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: "rgba(255,255,255,0.12)",
    strokeWidth: "1",
    strokeDasharray: "2 4"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "60",
    x2: "480",
    y2: "60"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "140",
    x2: "480",
    y2: "140"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "220",
    x2: "480",
    y2: "220"
  })), /*#__PURE__*/React.createElement("g", {
    stroke: "#F7F5F0",
    strokeWidth: "2",
    strokeLinecap: "square"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "40",
    y1: "56",
    x2: "40",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "28",
    y: "100",
    width: "24",
    height: "100",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "92",
    y1: "36",
    x2: "92",
    y2: "236"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "80",
    y: "80",
    width: "24",
    height: "130",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "144",
    y1: "86",
    x2: "144",
    y2: "216"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "132",
    y: "118",
    width: "24",
    height: "64",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "196",
    y1: "70",
    x2: "196",
    y2: "200"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "184",
    y: "128",
    width: "24",
    height: "30",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "248",
    y1: "44",
    x2: "248",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "236",
    y: "60",
    width: "24",
    height: "124",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "300",
    y1: "70",
    x2: "300",
    y2: "180"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "288",
    y: "86",
    width: "24",
    height: "58",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "352",
    y1: "30",
    x2: "352",
    y2: "170"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "340",
    y: "44",
    width: "24",
    height: "94",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "404",
    y1: "14",
    x2: "404",
    y2: "130"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "392",
    y: "26",
    width: "24",
    height: "76",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "456",
    y1: "28",
    x2: "456",
    y2: "112"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "444",
    y: "40",
    width: "24",
    height: "44",
    fill: "#E22A22"
  })));
}
Object.assign(__ds_scope, { LmsPlayer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/LmsPlayer.jsx", error: String((e && e.message) || e) }); }

// components/LmsSidebar.jsx
try { (() => {
// LMS — sidebar: course progress + module/lesson list. Real exported DS component.
function LmsSidebar({
  modules,
  current,
  onPick
}) {
  const totalLessons = modules.reduce((n, m) => n + m.lessons.length, 0);
  const done = modules.reduce((n, m) => n + m.lessons.filter(l => l.state === "done").length, 0);
  const pct = Math.round(done / totalLessons * 100);
  return /*#__PURE__*/React.createElement("aside", {
    className: "lms-sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-sidebar__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Curso"), /*#__PURE__*/React.createElement("h2", null, "Mapa do Trade"), /*#__PURE__*/React.createElement("div", {
    className: "progress"
  }, /*#__PURE__*/React.createElement("div", {
    className: "progress__bar"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: pct + "%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "progress__meta"
  }, /*#__PURE__*/React.createElement("span", null, pct, "% conclu\xEDdo"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, done, "/", totalLessons, " aulas")))), /*#__PURE__*/React.createElement("div", {
    className: "lms-modules"
  }, modules.map(mod => /*#__PURE__*/React.createElement("section", {
    key: mod.id,
    className: "lms-module"
  }, /*#__PURE__*/React.createElement("header", {
    className: "lms-module__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-module__name"
  }, mod.name), /*#__PURE__*/React.createElement("span", {
    className: "lms-module__count mono"
  }, mod.lessons.length, " aulas")), /*#__PURE__*/React.createElement("ul", {
    className: "lms-lessons"
  }, mod.lessons.map(l => /*#__PURE__*/React.createElement("li", {
    key: l.id,
    className: "lms-lesson " + (l.id === current ? "is-current" : "") + " is-" + l.state,
    onClick: () => onPick(l.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__pip is-" + l.state
  }, l.state === "done" ? /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check",
    style: {
      width: 11,
      height: 11
    }
  }) : l.state === "playing" ? /*#__PURE__*/React.createElement("i", {
    "data-lucide": "play",
    style: {
      width: 9,
      height: 9
    }
  }) : null), /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__num mono"
  }, l.num), /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__title"
  }, l.title), /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__time mono"
  }, l.time))))))));
}
Object.assign(__ds_scope, { LmsSidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/LmsSidebar.jsx", error: String((e && e.message) || e) }); }

// components/MktCatalogue.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Marketing — course grid. Real exported DS component.
const _courses = [{
  kind: "Curso",
  title: "Mapa do Trade",
  by: "Equipe TP",
  meta: "12 módulos · 38 aulas",
  badge: null
}, {
  kind: "Curso",
  title: "Padrões de Candlestick",
  by: "Marcos Moore",
  meta: "Análise técnica · 18 aulas",
  badge: "Popular"
}, {
  kind: "Comunidade",
  title: "Comunidade SST · Special Squad",
  by: "Trading Plan",
  meta: "Gratuito · Discord + Telegram",
  badge: "Novo"
}, {
  kind: "Mentoria",
  title: "OgroFlix — Projeto os 10%",
  by: "André Machado",
  meta: "Sala ao vivo · Morning Call",
  badge: null
}, {
  kind: "Curso",
  title: "Price Action — fundamentos",
  by: "Eduardo Becker",
  meta: "Gratuito · 12 aulas",
  badge: null
}, {
  kind: "Curso",
  title: "Robôs para Trade",
  by: "Caio Sasaki",
  meta: "Automação · 9 aulas",
  badge: null
}];
function MktCatalogue() {
  return /*#__PURE__*/React.createElement("section", {
    id: "cursos",
    className: "mkt-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Cat\xE1logo"), /*#__PURE__*/React.createElement("h2", null, "Cursos & Treinamentos"), /*#__PURE__*/React.createElement("p", {
    className: "mkt-section__lead"
  }, "Livros, manuais, guias de estrat\xE9gia e demais literatura para a forma\xE7\xE3o e aperfei\xE7oamento de traders iniciantes e veteranos.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__filters"
  }, ["Todos", "Day trade", "Swing", "Scalp", "Price action", "Cripto", "Forex"].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: c,
    className: "chip " + (i === 0 ? "chip--active" : "")
  }, c))), /*#__PURE__*/React.createElement("div", {
    className: "course-grid"
  }, _courses.map((c, i) => /*#__PURE__*/React.createElement(_CourseCard, _extends({
    key: i
  }, c)))));
}
function _CourseCard({
  kind,
  title,
  by,
  meta,
  badge
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "course-card"
  }, badge && /*#__PURE__*/React.createElement("span", {
    className: "badge " + (badge === "Novo" ? "badge--tape" : "badge--ink")
  }, badge), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, kind), /*#__PURE__*/React.createElement("h3", {
    className: "course-card__title"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "course-card__by"
  }, /*#__PURE__*/React.createElement("span", {
    className: "course-card__avatar"
  }), /*#__PURE__*/React.createElement("span", null, by)), /*#__PURE__*/React.createElement("div", {
    className: "course-card__meta"
  }, meta), /*#__PURE__*/React.createElement("div", {
    className: "course-card__cta"
  }, /*#__PURE__*/React.createElement("a", {
    className: "link"
  }, "Ver detalhes \u2192")));
}
Object.assign(__ds_scope, { MktCatalogue });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktCatalogue.jsx", error: String((e && e.message) || e) }); }

// components/MktEbooks.jsx
try { (() => {
// Marketing — e-book download list. Real exported DS component.
const _ebooks = [{
  title: "Trading in the Zone (edição BR)",
  author: "Mark Douglas",
  size: "PDF · 4,2 MB",
  price: "R$ 49,90"
}, {
  title: "Padrões de Candlestick",
  author: "Equipe TP",
  size: "PDF · 2,8 MB",
  price: "Grátis"
}, {
  title: "Magos do Mercado",
  author: "Jack D. Schwager",
  size: "PDF · 6,1 MB",
  price: "R$ 39,90"
}];
function MktEbooks() {
  return /*#__PURE__*/React.createElement("section", {
    id: "ebooks",
    className: "mkt-section mkt-section--paper"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Biblioteca"), /*#__PURE__*/React.createElement("h2", null, "E-books & literatura")), /*#__PURE__*/React.createElement("div", {
    className: "ebook-list"
  }, _ebooks.map((b, i) => /*#__PURE__*/React.createElement("article", {
    key: i,
    className: "ebook-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__cover"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "book-open"
  })), /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__body"
  }, /*#__PURE__*/React.createElement("h4", null, b.title), /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__meta"
  }, /*#__PURE__*/React.createElement("span", null, b.author), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, b.size))), /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__price"
  }, b.price), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary btn--sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 14,
      height: 14
    }
  }), " Baixar")))));
}
Object.assign(__ds_scope, { MktEbooks });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktEbooks.jsx", error: String((e && e.message) || e) }); }

// components/MktFooter.jsx
try { (() => {
// Marketing — footer. Real exported DS component.
function MktFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "mkt-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/tp-logo-300x71-white.png",
    alt: "Trading Plan"
  }), /*#__PURE__*/React.createElement("p", null, "Trading Plan Club produz, compila e disponibiliza cursos online, mentorias, aplicativos, e-books, folhas de cola, calend\xE1rios, wallpapers e demais material educativo para traders s\xE9rios e aspirantes.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__cols"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Cursos"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Mapa do Trade"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Padr\xF5es de Candlestick"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Price Action"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Rob\xF4s para Trade")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Recursos"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Calculadora R/R"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Calend\xE1rio Econ\xF4mico"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "E-books"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Blog")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Comunidade"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "SST \xB7 Discord"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "SST \xB7 Telegram"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "OgroFlix"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Quem Somos")))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__base"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Trading Plan Club \u2014 tradingplan.com.br"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "CNPJ 00.000.000/0000-00 \xB7 Bras\xEDlia, DF")));
}
Object.assign(__ds_scope, { MktFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktFooter.jsx", error: String((e && e.message) || e) }); }

// components/MktHeader.jsx
try { (() => {
// Marketing — site header / nav. Real exported DS component (mirrors the
// ui_kits/marketing/Header.jsx demo page markup 1:1, adjusted asset paths).
function MktHeader() {
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", {
    className: "mkt-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-header__inner"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "mkt-header__logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/tp-logo-300x71.png",
    alt: "Trading Plan"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "mkt-nav"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#cursos"
  }, "Cursos & Treinamentos"), /*#__PURE__*/React.createElement("a", {
    href: "#ebooks"
  }, "E-books"), /*#__PURE__*/React.createElement("a", {
    href: "#ferramentas"
  }, "Ferramentas"), /*#__PURE__*/React.createElement("a", {
    href: "#blog"
  }, "Blog"), /*#__PURE__*/React.createElement("a", {
    href: "#sobre"
  }, "Quem Somos")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-header__cta"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "link"
  }, "Entrar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary"
  }, "Aliste-se")), /*#__PURE__*/React.createElement("button", {
    className: "mkt-header__burger",
    onClick: () => setOpen(!open),
    "aria-label": "Menu"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "menu"
  }))), /*#__PURE__*/React.createElement(_TickerStrip, null));
}
function _TickerStrip() {
  const items = [{
    sym: "DOLFUT",
    px: "5.182,50",
    d: "+0,42%",
    dir: "up"
  }, {
    sym: "WINFUT",
    px: "137.420",
    d: "-1,18%",
    dir: "dn"
  }, {
    sym: "IBOV",
    px: "128.940",
    d: "+0,21%",
    dir: "up"
  }, {
    sym: "PETR4",
    px: "38,21",
    d: "+0,08%",
    dir: "up"
  }, {
    sym: "VALE3",
    px: "62,77",
    d: "-0,55%",
    dir: "dn"
  }, {
    sym: "BTC",
    px: "97.420",
    d: "+2,11%",
    dir: "up"
  }, {
    sym: "EURUSD",
    px: "1,0842",
    d: "-0,04%",
    dir: "dn"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "ticker-strip"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ticker-strip__inner"
  }, items.concat(items).map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ticker-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ticker-item__sym"
  }, t.sym), /*#__PURE__*/React.createElement("span", {
    className: "ticker-item__px"
  }, t.px), /*#__PURE__*/React.createElement("span", {
    className: "ticker-item__d " + (t.dir === "up" ? "bull" : "bear")
  }, t.dir === "up" ? "▲" : "▼", " ", t.d)))));
}
Object.assign(__ds_scope, { MktHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktHeader.jsx", error: String((e && e.message) || e) }); }

// components/MktHero.jsx
try { (() => {
// Marketing — hero (dark, like a chalkboard module). Real exported DS component.
function MktHero() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__left"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow eyebrow--inv"
  }, "Trading Plan Club \xB7 desde 2018"), /*#__PURE__*/React.createElement("h1", {
    className: "mkt-hero__title"
  }, "Para ", /*#__PURE__*/React.createElement("em", null, "trader s\xE9rio."), /*#__PURE__*/React.createElement("br", null), "Para quem quer ", /*#__PURE__*/React.createElement("em", null, "ficar entre os 10%.")), /*#__PURE__*/React.createElement("p", {
    className: "mkt-hero__lead"
  }, "N\xE3o \xE9 poss\xEDvel vencer como operador individual nos mercados financeiros sem conhecimento, sem disciplina e sem aceitar perdas com gest\xE3o de risco. Tudo isso deve estar no seu Trading Plan \u2014 e \xE9 por isso que ele \xE9 essencial."), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__ctas"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary btn--lg"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "graduation-cap",
    style: {
      width: 18,
      height: 18
    }
  }), "Ver cursos"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--ghost-inv btn--lg"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 18,
      height: 18
    }
  }), "Baixar e-book gr\xE1tis")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__stats"
  }, /*#__PURE__*/React.createElement(_Stat, {
    n: "300 mil+",
    l: "traders na comunidade"
  }), /*#__PURE__*/React.createElement(_Stat, {
    n: "40+",
    l: "aulas gratuitas"
  }), /*#__PURE__*/React.createElement(_Stat, {
    n: "6 anos",
    l: "formando profissionais"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__chart",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(_ChartArt, null))));
}
function _Stat({
  n,
  l
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__n"
  }, n), /*#__PURE__*/React.createElement("span", {
    className: "stat__l"
  }, l));
}
function _ChartArt() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 480 280",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: "rgba(247,245,240,0.18)",
    strokeWidth: "1",
    strokeDasharray: "2 4"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "60",
    x2: "480",
    y2: "60"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "140",
    x2: "480",
    y2: "140"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "220",
    x2: "480",
    y2: "220"
  })), /*#__PURE__*/React.createElement("g", {
    stroke: "#F7F5F0",
    strokeWidth: "2",
    strokeLinecap: "square"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "40",
    y1: "56",
    x2: "40",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "28",
    y: "100",
    width: "24",
    height: "100",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "92",
    y1: "36",
    x2: "92",
    y2: "236"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "80",
    y: "80",
    width: "24",
    height: "130",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "144",
    y1: "86",
    x2: "144",
    y2: "216"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "132",
    y: "118",
    width: "24",
    height: "64",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "196",
    y1: "70",
    x2: "196",
    y2: "200"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "184",
    y: "128",
    width: "24",
    height: "30",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "248",
    y1: "44",
    x2: "248",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "236",
    y: "60",
    width: "24",
    height: "124",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "300",
    y1: "70",
    x2: "300",
    y2: "180"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "288",
    y: "86",
    width: "24",
    height: "58",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "352",
    y1: "30",
    x2: "352",
    y2: "170"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "340",
    y: "44",
    width: "24",
    height: "94",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "404",
    y1: "14",
    x2: "404",
    y2: "130"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "392",
    y: "26",
    width: "24",
    height: "76",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "456",
    y1: "28",
    x2: "456",
    y2: "112"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "444",
    y: "40",
    width: "24",
    height: "44",
    fill: "#E22A22"
  })));
}
Object.assign(__ds_scope, { MktHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktHero.jsx", error: String((e && e.message) || e) }); }

// components/MktQuotes.jsx
try { (() => {
// Marketing — pull-quote strip from notable traders. Real exported DS component.
const _quotes = [{
  q: "Em uma sequência perdedora, instintivamente opero menor e às vezes dou um tempo. É um bom hábito começar tudo de novo.",
  who: "Brian Gelber"
}, {
  q: "Alguns dos traders mais notáveis e interessantes operam visando mais do que lucro. Eles, possivelmente, o fazem também por diversão.",
  who: "Ed Seykota"
}, {
  q: "Prefiro operar para ganhar pequenos lucros e tentar erradicar as operações desvantajosas. Eu não quero assumir nenhum tipo de risco.",
  who: "Mark Weinstein"
}, {
  q: "Não personalize o mercado. O mercado não é um desafio pessoal. Ele é totalmente impessoal e não se importa se você ganha dinheiro ou não.",
  who: "Bruce Kovner"
}, {
  q: "Nós sabemos que não sabemos. Não importa qual informação você tenha, não importa o que esteja fazendo, você pode estar errado.",
  who: "Larry White"
}];
function MktQuotes() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-quotes"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-quotes__inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow eyebrow--inv"
  }, "Magos do Mercado"), /*#__PURE__*/React.createElement("div", {
    className: "mkt-quotes__grid"
  }, _quotes.map((q, i) => /*#__PURE__*/React.createElement("figure", {
    key: i,
    className: "quote"
  }, /*#__PURE__*/React.createElement("blockquote", null, "\u201C", q.q, "\u201D"), /*#__PURE__*/React.createElement("figcaption", null, "\u2014 ", q.who))))));
}
Object.assign(__ds_scope, { MktQuotes });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktQuotes.jsx", error: String((e && e.message) || e) }); }

// components/MktTools.jsx
try { (() => {
// Marketing — calculators / tools grid. Real exported DS component.
const _tools = [{
  name: "Calculadora Risco / Retorno",
  desc: "Avaliação abrangente de proporções e taxa de acerto.",
  icon: "calculator"
}, {
  name: "Calculadora de Pip",
  desc: "Valor em dólares do pip por par e tamanho de lote.",
  icon: "ruler"
}, {
  name: "Calendário Econômico",
  desc: "Eventos do mercado financeiro mundial em tempo real.",
  icon: "calendar-clock"
}, {
  name: "Conversor de Moedas",
  desc: "Câmbio de moedas e criptomoedas em tempo real.",
  icon: "refresh-ccw"
}];
function MktTools() {
  return /*#__PURE__*/React.createElement("section", {
    id: "ferramentas",
    className: "mkt-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Ferramentas"), /*#__PURE__*/React.createElement("h2", null, "Calculadoras & utilidades")), /*#__PURE__*/React.createElement("div", {
    className: "tools-grid"
  }, _tools.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "tool-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tool-card__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": t.icon
  })), /*#__PURE__*/React.createElement("h4", null, t.name), /*#__PURE__*/React.createElement("p", null, t.desc), /*#__PURE__*/React.createElement("a", {
    className: "link"
  }, "Abrir ferramenta \u2192")))));
}
Object.assign(__ds_scope, { MktTools });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MktTools.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lms/LmsHeaderDemo.jsx
try { (() => {
// LMS demo-page top bar (logo, breadcrumbs, search, user). This is the
// page-specific copy used by ui_kits/lms/index.html's standalone Babel
// demo — see components/LmsHeader.jsx for the real exported DS component.
function LmsHeaderDemo({
  courseTitle
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "lms-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-header__l"
  }, /*#__PURE__*/React.createElement("img", {
    className: "lms-header__logo",
    src: "../../assets/tp-logo-300x71.png",
    alt: "Trading Plan"
  }), /*#__PURE__*/React.createElement("nav", {
    className: "crumbs"
  }, /*#__PURE__*/React.createElement("a", null, "Cursos"), /*#__PURE__*/React.createElement("span", {
    className: "crumb-sep"
  }, "/"), /*#__PURE__*/React.createElement("a", null, "An\xE1lise t\xE9cnica"), /*#__PURE__*/React.createElement("span", {
    className: "crumb-sep"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: "crumb-current"
  }, courseTitle))), /*#__PURE__*/React.createElement("div", {
    className: "lms-header__r"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-search"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "search"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Buscar aula, m\xF3dulo ou conte\xFAdo\u2026"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    "aria-label": "Notifica\xE7\xF5es"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "bell"
  }), /*#__PURE__*/React.createElement("span", {
    className: "pip"
  })), /*#__PURE__*/React.createElement("div", {
    className: "lms-user"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-user__avatar"
  }, "DT"), /*#__PURE__*/React.createElement("div", {
    className: "lms-user__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-user__name"
  }, "Daniel Trader"), /*#__PURE__*/React.createElement("span", {
    className: "lms-user__plan"
  }, "Plano \xB7 SST")))));
}
window.LmsHeaderDemo = LmsHeaderDemo;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lms/LmsHeaderDemo.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lms/Player.jsx
try { (() => {
// LMS — player area (video placeholder with controls + tabbed below).
function LmsPlayer({
  lesson,
  onNext,
  onPrev
}) {
  const [tab, setTab] = React.useState("notes");
  return /*#__PURE__*/React.createElement("main", {
    className: "lms-main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-player"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-player__frame"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-player__art"
  }, /*#__PURE__*/React.createElement(PlayerChartArt, null)), /*#__PURE__*/React.createElement("button", {
    className: "lms-player__play",
    "aria-label": "Reproduzir"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "play",
    style: {
      width: 36,
      height: 36
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "lms-player__bar"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Anterior",
    onClick: onPrev
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "skip-back"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Pausar"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "pause"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Pr\xF3ximo",
    onClick: onNext
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "skip-forward"
  })), /*#__PURE__*/React.createElement("div", {
    className: "lms-player__time mono"
  }, "04:18 / ", lesson.time), /*#__PURE__*/React.createElement("div", {
    className: "lms-player__scrub"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "38%"
    }
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Volume"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "volume-2"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn icon-btn--inv",
    "aria-label": "Tela cheia"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "maximize"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, lesson.mod), /*#__PURE__*/React.createElement("h1", null, lesson.title), /*#__PURE__*/React.createElement("div", {
    className: "lesson-head__meta"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "user",
    style: {
      width: 14,
      height: 14
    }
  }), " ", lesson.author), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "clock",
    style: {
      width: 14,
      height: 14
    }
  }), " ", lesson.time), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, lesson.num))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-head__cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn--sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 14,
      height: 14
    }
  }), " Material"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary btn--sm",
    onClick: onNext
  }, "Pr\xF3xima aula ", /*#__PURE__*/React.createElement("i", {
    "data-lucide": "arrow-right",
    style: {
      width: 14,
      height: 14
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-tabs"
  }, [["notes", "Notas da aula"], ["transcript", "Transcrição"], ["downloads", "Material (3)"], ["discussion", "Discussão (12)"]].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: "lesson-tab " + (tab === id ? "is-active" : ""),
    onClick: () => setTab(id)
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "lesson-body"
  }, tab === "notes" && /*#__PURE__*/React.createElement(LessonNotes, null), tab === "transcript" && /*#__PURE__*/React.createElement("p", {
    className: "lesson-body__p"
  }, "A movimenta\xE7\xE3o do pre\xE7o no tempo forma candlesticks. Candlesticks agrupados formam pernas. Pernas formam ciclos. O mercado est\xE1 sempre em algum ciclo \u2014 algumas vezes, simultaneamente, em mais de um\u2026"), tab === "downloads" && /*#__PURE__*/React.createElement(LessonDownloads, null), tab === "discussion" && /*#__PURE__*/React.createElement(LessonDiscussion, null)));
}
function LessonNotes() {
  return /*#__PURE__*/React.createElement("article", {
    className: "lesson-body__article"
  }, /*#__PURE__*/React.createElement("p", null, "A movimenta\xE7\xE3o do pre\xE7o no tempo forma ", /*#__PURE__*/React.createElement("strong", null, "candlesticks"), ". Candlesticks agrupados formam ", /*#__PURE__*/React.createElement("strong", null, "pernas"), ". Pernas formam ", /*#__PURE__*/React.createElement("strong", null, "ciclos"), ". O mercado est\xE1 sempre em algum ciclo \u2014 algumas vezes, simultaneamente, em mais de um."), /*#__PURE__*/React.createElement("p", null, "A an\xE1lise de candlesticks, pernas e ciclos nos mostra a for\xE7a \u2014 ou a falta dela \u2014 nos movimentos do pre\xE7o. Movimentos fortes s\xE3o, estatisticamente, improv\xE1veis de serem revertidos."), /*#__PURE__*/React.createElement("h3", null, "Pontos-chave"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "Candle de for\xE7a tem corpo grande e pavios pequenos no sentido do movimento."), /*#__PURE__*/React.createElement("li", null, "Candle de exaust\xE3o tem corpo pequeno e pavio longo contra o movimento."), /*#__PURE__*/React.createElement("li", null, "Doji indica equil\xEDbrio entre compradores e vendedores \u2014 aten\xE7\xE3o redobrada.")), /*#__PURE__*/React.createElement("blockquote", null, "\u201CN\xE3o personalize o mercado. O mercado n\xE3o \xE9 um desafio pessoal. Ele \xE9 totalmente impessoal e n\xE3o se importa se voc\xEA ganha dinheiro ou n\xE3o.\u201D", /*#__PURE__*/React.createElement("cite", null, "\u2014 Bruce Kovner")));
}
function LessonDownloads() {
  const files = [{
    name: "Aula 07 — slides.pdf",
    size: "PDF · 1,8 MB"
  }, {
    name: "Cheat-sheet candles.pdf",
    size: "PDF · 320 KB"
  }, {
    name: "Planilha de gestão de risco.xlsx",
    size: "XLSX · 84 KB"
  }];
  return /*#__PURE__*/React.createElement("ul", {
    className: "downloads"
  }, files.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "downloads__row"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "file-text"
  }), /*#__PURE__*/React.createElement("span", {
    className: "downloads__name"
  }, f.name), /*#__PURE__*/React.createElement("span", {
    className: "downloads__size mono"
  }, f.size), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 14,
      height: 14
    }
  }), " Baixar"))));
}
function LessonDiscussion() {
  const posts = [{
    who: "Marina C.",
    when: "há 2h",
    t: "Alguém pode explicar como diferenciar uma perna de continuação de uma de reversão na prática?"
  }, {
    who: "André M.",
    when: "há 1h",
    t: "Marina, costumo olhar o contexto do ciclo maior. Se o ciclo está em tendência, perna no sentido = continuação."
  }];
  return /*#__PURE__*/React.createElement("ul", {
    className: "discussion"
  }, posts.map((p, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "discussion__post"
  }, /*#__PURE__*/React.createElement("span", {
    className: "discussion__avatar"
  }, p.who.split(" ").map(x => x[0]).join("")), /*#__PURE__*/React.createElement("div", {
    className: "discussion__body"
  }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("strong", null, p.who), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, p.when)), /*#__PURE__*/React.createElement("p", null, p.t)))));
}
function PlayerChartArt() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 480 280",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: "rgba(255,255,255,0.12)",
    strokeWidth: "1",
    strokeDasharray: "2 4"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "60",
    x2: "480",
    y2: "60"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "140",
    x2: "480",
    y2: "140"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "220",
    x2: "480",
    y2: "220"
  })), /*#__PURE__*/React.createElement("g", {
    stroke: "#F7F5F0",
    strokeWidth: "2",
    strokeLinecap: "square"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "40",
    y1: "56",
    x2: "40",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "28",
    y: "100",
    width: "24",
    height: "100",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "92",
    y1: "36",
    x2: "92",
    y2: "236"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "80",
    y: "80",
    width: "24",
    height: "130",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "144",
    y1: "86",
    x2: "144",
    y2: "216"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "132",
    y: "118",
    width: "24",
    height: "64",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "196",
    y1: "70",
    x2: "196",
    y2: "200"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "184",
    y: "128",
    width: "24",
    height: "30",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "248",
    y1: "44",
    x2: "248",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "236",
    y: "60",
    width: "24",
    height: "124",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "300",
    y1: "70",
    x2: "300",
    y2: "180"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "288",
    y: "86",
    width: "24",
    height: "58",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "352",
    y1: "30",
    x2: "352",
    y2: "170"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "340",
    y: "44",
    width: "24",
    height: "94",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "404",
    y1: "14",
    x2: "404",
    y2: "130"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "392",
    y: "26",
    width: "24",
    height: "76",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "456",
    y1: "28",
    x2: "456",
    y2: "112"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "444",
    y: "40",
    width: "24",
    height: "44",
    fill: "#E22A22"
  })));
}
window.LmsPlayer = LmsPlayer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lms/Player.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lms/Sidebar.jsx
try { (() => {
// LMS — sidebar: course progress + module/lesson list.
function LmsSidebar({
  modules,
  current,
  onPick
}) {
  const totalLessons = modules.reduce((n, m) => n + m.lessons.length, 0);
  const done = modules.reduce((n, m) => n + m.lessons.filter(l => l.state === "done").length, 0);
  const pct = Math.round(done / totalLessons * 100);
  return /*#__PURE__*/React.createElement("aside", {
    className: "lms-sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lms-sidebar__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Curso"), /*#__PURE__*/React.createElement("h2", null, "Mapa do Trade"), /*#__PURE__*/React.createElement("div", {
    className: "progress"
  }, /*#__PURE__*/React.createElement("div", {
    className: "progress__bar"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: pct + "%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "progress__meta"
  }, /*#__PURE__*/React.createElement("span", null, pct, "% conclu\xEDdo"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, done, "/", totalLessons, " aulas")))), /*#__PURE__*/React.createElement("div", {
    className: "lms-modules"
  }, modules.map(mod => /*#__PURE__*/React.createElement("section", {
    key: mod.id,
    className: "lms-module"
  }, /*#__PURE__*/React.createElement("header", {
    className: "lms-module__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-module__name"
  }, mod.name), /*#__PURE__*/React.createElement("span", {
    className: "lms-module__count mono"
  }, mod.lessons.length, " aulas")), /*#__PURE__*/React.createElement("ul", {
    className: "lms-lessons"
  }, mod.lessons.map(l => /*#__PURE__*/React.createElement("li", {
    key: l.id,
    className: "lms-lesson " + (l.id === current ? "is-current" : "") + " is-" + l.state,
    onClick: () => onPick(l.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__pip is-" + l.state
  }, l.state === "done" ? /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check",
    style: {
      width: 11,
      height: 11
    }
  }) : l.state === "playing" ? /*#__PURE__*/React.createElement("i", {
    "data-lucide": "play",
    style: {
      width: 9,
      height: 9
    }
  }) : null), /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__num mono"
  }, l.num), /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__title"
  }, l.title), /*#__PURE__*/React.createElement("span", {
    className: "lms-lesson__time mono"
  }, l.time))))))));
}
window.LmsSidebar = LmsSidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lms/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Catalogue.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Marketing — course / e-book / tool grid.
const courses = [{
  kind: "Curso",
  title: "Mapa do Trade",
  by: "Equipe TP",
  meta: "12 módulos · 38 aulas",
  badge: null
}, {
  kind: "Curso",
  title: "Padrões de Candlestick",
  by: "Marcos Moore",
  meta: "Análise técnica · 18 aulas",
  badge: "Popular"
}, {
  kind: "Comunidade",
  title: "Comunidade SST · Special Squad",
  by: "Trading Plan",
  meta: "Gratuito · Discord + Telegram",
  badge: "Novo"
}, {
  kind: "Mentoria",
  title: "OgroFlix — Projeto os 10%",
  by: "André Machado",
  meta: "Sala ao vivo · Morning Call",
  badge: null
}, {
  kind: "Curso",
  title: "Price Action — fundamentos",
  by: "Eduardo Becker",
  meta: "Gratuito · 12 aulas",
  badge: null
}, {
  kind: "Curso",
  title: "Robôs para Trade",
  by: "Caio Sasaki",
  meta: "Automação · 9 aulas",
  badge: null
}];
const ebooks = [{
  title: "Trading in the Zone (edição BR)",
  author: "Mark Douglas",
  size: "PDF · 4,2 MB",
  price: "R$ 49,90"
}, {
  title: "Padrões de Candlestick",
  author: "Equipe TP",
  size: "PDF · 2,8 MB",
  price: "Grátis"
}, {
  title: "Magos do Mercado",
  author: "Jack D. Schwager",
  size: "PDF · 6,1 MB",
  price: "R$ 39,90"
}];
const tools = [{
  name: "Calculadora Risco / Retorno",
  desc: "Avaliação abrangente de proporções e taxa de acerto.",
  icon: "calculator"
}, {
  name: "Calculadora de Pip",
  desc: "Valor em dólares do pip por par e tamanho de lote.",
  icon: "ruler"
}, {
  name: "Calendário Econômico",
  desc: "Eventos do mercado financeiro mundial em tempo real.",
  icon: "calendar-clock"
}, {
  name: "Conversor de Moedas",
  desc: "Câmbio de moedas e criptomoedas em tempo real.",
  icon: "refresh-ccw"
}];
function MktCatalogue() {
  return /*#__PURE__*/React.createElement("section", {
    id: "cursos",
    className: "mkt-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Cat\xE1logo"), /*#__PURE__*/React.createElement("h2", null, "Cursos & Treinamentos"), /*#__PURE__*/React.createElement("p", {
    className: "mkt-section__lead"
  }, "Livros, manuais, guias de estrat\xE9gia e demais literatura para a forma\xE7\xE3o e aperfei\xE7oamento de traders iniciantes e veteranos.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__filters"
  }, ["Todos", "Day trade", "Swing", "Scalp", "Price action", "Cripto", "Forex"].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: c,
    className: "chip " + (i === 0 ? "chip--active" : "")
  }, c))), /*#__PURE__*/React.createElement("div", {
    className: "course-grid"
  }, courses.map((c, i) => /*#__PURE__*/React.createElement(CourseCard, _extends({
    key: i
  }, c)))));
}
function CourseCard({
  kind,
  title,
  by,
  meta,
  badge
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "course-card"
  }, badge && /*#__PURE__*/React.createElement("span", {
    className: "badge " + (badge === "Novo" ? "badge--tape" : "badge--ink")
  }, badge), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, kind), /*#__PURE__*/React.createElement("h3", {
    className: "course-card__title"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "course-card__by"
  }, /*#__PURE__*/React.createElement("span", {
    className: "course-card__avatar"
  }), /*#__PURE__*/React.createElement("span", null, by)), /*#__PURE__*/React.createElement("div", {
    className: "course-card__meta"
  }, meta), /*#__PURE__*/React.createElement("div", {
    className: "course-card__cta"
  }, /*#__PURE__*/React.createElement("a", {
    className: "link"
  }, "Ver detalhes \u2192")));
}
function MktEbooks() {
  return /*#__PURE__*/React.createElement("section", {
    id: "ebooks",
    className: "mkt-section mkt-section--paper"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Biblioteca"), /*#__PURE__*/React.createElement("h2", null, "E-books & literatura")), /*#__PURE__*/React.createElement("div", {
    className: "ebook-list"
  }, ebooks.map((b, i) => /*#__PURE__*/React.createElement("article", {
    key: i,
    className: "ebook-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__cover"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "book-open"
  })), /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__body"
  }, /*#__PURE__*/React.createElement("h4", null, b.title), /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__meta"
  }, /*#__PURE__*/React.createElement("span", null, b.author), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, b.size))), /*#__PURE__*/React.createElement("div", {
    className: "ebook-row__price"
  }, b.price), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary btn--sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 14,
      height: 14
    }
  }), " Baixar")))));
}
function MktTools() {
  return /*#__PURE__*/React.createElement("section", {
    id: "ferramentas",
    className: "mkt-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Ferramentas"), /*#__PURE__*/React.createElement("h2", null, "Calculadoras & utilidades")), /*#__PURE__*/React.createElement("div", {
    className: "tools-grid"
  }, tools.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "tool-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tool-card__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": t.icon
  })), /*#__PURE__*/React.createElement("h4", null, t.name), /*#__PURE__*/React.createElement("p", null, t.desc), /*#__PURE__*/React.createElement("a", {
    className: "link"
  }, "Abrir ferramenta \u2192")))));
}
window.MktCatalogue = MktCatalogue;
window.MktEbooks = MktEbooks;
window.MktTools = MktTools;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Catalogue.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Footer.jsx
try { (() => {
// Marketing — footer.
function MktFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "mkt-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/tp-logo-300x71-white.png",
    alt: "Trading Plan"
  }), /*#__PURE__*/React.createElement("p", null, "Trading Plan Club produz, compila e disponibiliza cursos online, mentorias, aplicativos, e-books, folhas de cola, calend\xE1rios, wallpapers e demais material educativo para traders s\xE9rios e aspirantes.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__cols"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Cursos"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Mapa do Trade"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Padr\xF5es de Candlestick"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Price Action"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Rob\xF4s para Trade")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Recursos"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Calculadora R/R"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Calend\xE1rio Econ\xF4mico"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "E-books"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Blog")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Comunidade"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "SST \xB7 Discord"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "SST \xB7 Telegram"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "OgroFlix"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Quem Somos")))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__base"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Trading Plan Club \u2014 tradingplan.com.br"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "CNPJ 00.000.000/0000-00 \xB7 Bras\xEDlia, DF")));
}
window.MktFooter = MktFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Header.jsx
try { (() => {
// Marketing — site header / nav.
function MktHeader() {
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", {
    className: "mkt-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-header__inner"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "mkt-header__logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/tp-logo-300x71.png",
    alt: "Trading Plan"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "mkt-nav"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#cursos"
  }, "Cursos & Treinamentos"), /*#__PURE__*/React.createElement("a", {
    href: "#ebooks"
  }, "E-books"), /*#__PURE__*/React.createElement("a", {
    href: "#ferramentas"
  }, "Ferramentas"), /*#__PURE__*/React.createElement("a", {
    href: "#blog"
  }, "Blog"), /*#__PURE__*/React.createElement("a", {
    href: "#sobre"
  }, "Quem Somos")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-header__cta"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "link"
  }, "Entrar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary"
  }, "Aliste-se")), /*#__PURE__*/React.createElement("button", {
    className: "mkt-header__burger",
    onClick: () => setOpen(!open),
    "aria-label": "Menu"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "menu"
  }))), /*#__PURE__*/React.createElement(TickerStrip, null));
}
function TickerStrip() {
  const items = [{
    sym: "DOLFUT",
    px: "5.182,50",
    d: "+0,42%",
    dir: "up"
  }, {
    sym: "WINFUT",
    px: "137.420",
    d: "-1,18%",
    dir: "dn"
  }, {
    sym: "IBOV",
    px: "128.940",
    d: "+0,21%",
    dir: "up"
  }, {
    sym: "PETR4",
    px: "38,21",
    d: "+0,08%",
    dir: "up"
  }, {
    sym: "VALE3",
    px: "62,77",
    d: "-0,55%",
    dir: "dn"
  }, {
    sym: "BTC",
    px: "97.420",
    d: "+2,11%",
    dir: "up"
  }, {
    sym: "EURUSD",
    px: "1,0842",
    d: "-0,04%",
    dir: "dn"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "ticker-strip"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ticker-strip__inner"
  }, items.concat(items).map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ticker-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ticker-item__sym"
  }, t.sym), /*#__PURE__*/React.createElement("span", {
    className: "ticker-item__px"
  }, t.px), /*#__PURE__*/React.createElement("span", {
    className: "ticker-item__d " + (t.dir === "up" ? "bull" : "bear")
  }, t.dir === "up" ? "▲" : "▼", " ", t.d)))));
}
window.MktHeader = MktHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Hero.jsx
try { (() => {
// Marketing — hero (dark, like a chalkboard module).
function MktHero() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__left"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow eyebrow--inv"
  }, "Trading Plan Club \xB7 desde 2018"), /*#__PURE__*/React.createElement("h1", {
    className: "mkt-hero__title"
  }, "Para ", /*#__PURE__*/React.createElement("em", null, "trader s\xE9rio."), /*#__PURE__*/React.createElement("br", null), "Para quem quer ", /*#__PURE__*/React.createElement("em", null, "ficar entre os 10%.")), /*#__PURE__*/React.createElement("p", {
    className: "mkt-hero__lead"
  }, "N\xE3o \xE9 poss\xEDvel vencer como operador individual nos mercados financeiros sem conhecimento, sem disciplina e sem aceitar perdas com gest\xE3o de risco. Tudo isso deve estar no seu Trading Plan \u2014 e \xE9 por isso que ele \xE9 essencial."), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__ctas"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn--primary btn--lg"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "graduation-cap",
    style: {
      width: 18,
      height: 18
    }
  }), "Ver cursos"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn--ghost-inv btn--lg"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "download",
    style: {
      width: 18,
      height: 18
    }
  }), "Baixar e-book gr\xE1tis")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__stats"
  }, /*#__PURE__*/React.createElement(Stat, {
    n: "300 mil+",
    l: "traders na comunidade"
  }), /*#__PURE__*/React.createElement(Stat, {
    n: "40+",
    l: "aulas gratuitas"
  }), /*#__PURE__*/React.createElement(Stat, {
    n: "6 anos",
    l: "formando profissionais"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__chart",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ChartArt, null))));
}
function Stat({
  n,
  l
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__n"
  }, n), /*#__PURE__*/React.createElement("span", {
    className: "stat__l"
  }, l));
}
function ChartArt() {
  // The signature candle motif used in preview/motif-candles.html
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 480 280",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: "rgba(247,245,240,0.18)",
    strokeWidth: "1",
    strokeDasharray: "2 4"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "60",
    x2: "480",
    y2: "60"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "140",
    x2: "480",
    y2: "140"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "220",
    x2: "480",
    y2: "220"
  })), /*#__PURE__*/React.createElement("g", {
    stroke: "#F7F5F0",
    strokeWidth: "2",
    strokeLinecap: "square"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "40",
    y1: "56",
    x2: "40",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "28",
    y: "100",
    width: "24",
    height: "100",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "92",
    y1: "36",
    x2: "92",
    y2: "236"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "80",
    y: "80",
    width: "24",
    height: "130",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "144",
    y1: "86",
    x2: "144",
    y2: "216"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "132",
    y: "118",
    width: "24",
    height: "64",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "196",
    y1: "70",
    x2: "196",
    y2: "200"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "184",
    y: "128",
    width: "24",
    height: "30",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "248",
    y1: "44",
    x2: "248",
    y2: "226"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "236",
    y: "60",
    width: "24",
    height: "124",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "300",
    y1: "70",
    x2: "300",
    y2: "180"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "288",
    y: "86",
    width: "24",
    height: "58",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "352",
    y1: "30",
    x2: "352",
    y2: "170"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "340",
    y: "44",
    width: "24",
    height: "94",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "404",
    y1: "14",
    x2: "404",
    y2: "130"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "392",
    y: "26",
    width: "24",
    height: "76",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "456",
    y1: "28",
    x2: "456",
    y2: "112"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "444",
    y: "40",
    width: "24",
    height: "44",
    fill: "#E22A22"
  })));
}
window.MktHero = MktHero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Quotes.jsx
try { (() => {
// Marketing — pull-quote strip from notable traders.
const quotes = [{
  q: "Em uma sequência perdedora, instintivamente opero menor e às vezes dou um tempo. É um bom hábito começar tudo de novo.",
  who: "Brian Gelber"
}, {
  q: "Alguns dos traders mais notáveis e interessantes operam visando mais do que lucro. Eles, possivelmente, o fazem também por diversão.",
  who: "Ed Seykota"
}, {
  q: "Prefiro operar para ganhar pequenos lucros e tentar erradicar as operações desvantajosas. Eu não quero assumir nenhum tipo de risco.",
  who: "Mark Weinstein"
}, {
  q: "Não personalize o mercado. O mercado não é um desafio pessoal. Ele é totalmente impessoal e não se importa se você ganha dinheiro ou não.",
  who: "Bruce Kovner"
}, {
  q: "Nós sabemos que não sabemos. Não importa qual informação você tenha, não importa o que esteja fazendo, você pode estar errado.",
  who: "Larry White"
}];
function MktQuotes() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-quotes"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-quotes__inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow eyebrow--inv"
  }, "Magos do Mercado"), /*#__PURE__*/React.createElement("div", {
    className: "mkt-quotes__grid"
  }, quotes.map((q, i) => /*#__PURE__*/React.createElement("figure", {
    key: i,
    className: "quote"
  }, /*#__PURE__*/React.createElement("blockquote", null, "\u201C", q.q, "\u201D"), /*#__PURE__*/React.createElement("figcaption", null, "\u2014 ", q.who))))));
}
window.MktQuotes = MktQuotes;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Quotes.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/Atoms.jsx
try { (() => {
// Shared atoms for all social posts.

function CandleStrip({
  count = 22,
  fg = "#0E0E0E",
  height = 80
}) {
  // Predictable pseudo-random ish: deterministic price walk
  const candles = React.useMemo(() => {
    let y = 50;
    const out = [];
    for (let i = 0; i < count; i++) {
      const dir = Math.sin(i * 1.7) > 0 ? 1 : -1;
      const size = 8 + Math.abs(Math.cos(i * 0.9)) * 28;
      const wickT = 4 + Math.abs(Math.sin(i * 1.3)) * 10;
      const wickB = 4 + Math.abs(Math.cos(i * 0.6)) * 10;
      const open = y;
      const close = y + dir * size;
      y = close + Math.sin(i * 2.1) * 4;
      out.push({
        open,
        close,
        wickT,
        wickB,
        dir
      });
    }
    return out;
  }, [count]);
  const w = 1000,
    h = 100;
  const step = w / count;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${h}`,
    className: "candle-strip",
    preserveAspectRatio: "none",
    style: {
      height
    }
  }, /*#__PURE__*/React.createElement("g", {
    stroke: fg,
    strokeWidth: "3",
    strokeLinecap: "square"
  }, candles.map((c, i) => {
    const cx = step * i + step / 2;
    const bodyTop = Math.min(c.open, c.close);
    const bodyBot = Math.max(c.open, c.close);
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("line", {
      x1: cx,
      y1: bodyTop - c.wickT,
      x2: cx,
      y2: bodyBot + c.wickB
    }), /*#__PURE__*/React.createElement("rect", {
      x: cx - step * 0.32,
      y: bodyTop,
      width: step * 0.64,
      height: Math.max(2, bodyBot - bodyTop),
      fill: c.dir > 0 ? "#1FA938" : "#E22A22"
    }));
  })));
}
function ChartFrame({
  children,
  w = 800,
  h = 400,
  fg = "#F7F5F0",
  grid = "rgba(247,245,240,0.18)"
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${h}`,
    className: "chart-art",
    preserveAspectRatio: "xMidYMid meet"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: grid,
    strokeWidth: "1",
    strokeDasharray: "2 6"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: h * 0.25,
    x2: w,
    y2: h * 0.25
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: h * 0.5,
    x2: w,
    y2: h * 0.5
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: h * 0.75,
    x2: w,
    y2: h * 0.75
  })), /*#__PURE__*/React.createElement("g", {
    stroke: fg,
    strokeWidth: "3",
    strokeLinecap: "square"
  }, children));
}

// Decorative big chart for hero blocks
function HeroChart({
  fg = "#F7F5F0",
  grid
}) {
  return /*#__PURE__*/React.createElement(ChartFrame, {
    fg: fg,
    grid: grid
  }, /*#__PURE__*/React.createElement("line", {
    x1: "60",
    y1: "80",
    x2: "60",
    y2: "320"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "40",
    y: "140",
    width: "40",
    height: "140",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "160",
    y1: "50",
    x2: "160",
    y2: "340"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "140",
    y: "100",
    width: "40",
    height: "180",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "260",
    y1: "120",
    x2: "260",
    y2: "290"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "240",
    y: "160",
    width: "40",
    height: "90",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "360",
    y1: "100",
    x2: "360",
    y2: "280"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "340",
    y: "180",
    width: "40",
    height: "40",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "460",
    y1: "60",
    x2: "460",
    y2: "320"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "440",
    y: "80",
    width: "40",
    height: "180",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "560",
    y1: "100",
    x2: "560",
    y2: "250"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "540",
    y: "120",
    width: "40",
    height: "80",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "660",
    y1: "40",
    x2: "660",
    y2: "240"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "640",
    y: "60",
    width: "40",
    height: "130",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "760",
    y1: "20",
    x2: "760",
    y2: "180"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "740",
    y: "36",
    width: "40",
    height: "110",
    fill: "#1FA938"
  }));
}
function CornerMark({
  inv = false,
  url = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "corner-mark"
  }, /*#__PURE__*/React.createElement("img", {
    src: inv ? "../../assets/tp-logo-300x71-white.png" : "../../assets/tp-logo-300x71.png",
    alt: "Trading Plan"
  }), url && /*#__PURE__*/React.createElement("span", {
    className: "corner-mark__url"
  }, "tradingplan.com.br"));
}
function PlayGlyph() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "play-blob__icon",
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "6,4 20,12 6,20",
    fill: "#0E0E0E"
  }));
}
function FaceP({
  size = 220,
  initials = "TP",
  inv = false,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "face-placeholder" + (inv ? " face-placeholder--inv" : ""),
    style: {
      width: size,
      height: size,
      fontSize: size * 0.36,
      ...style
    }
  }, initials);
}
function TickerBar({
  items
}) {
  const defaults = [{
    sym: "DOLFUT",
    px: "5.182,50",
    d: "+0,42%",
    dir: "up"
  }, {
    sym: "WINFUT",
    px: "137.420",
    d: "-1,18%",
    dir: "dn"
  }, {
    sym: "IBOV",
    px: "128.940",
    d: "+0,21%",
    dir: "up"
  }, {
    sym: "PETR4",
    px: "38,21",
    d: "+0,08%",
    dir: "up"
  }, {
    sym: "BTC",
    px: "97.420",
    d: "+2,11%",
    dir: "up"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "ticker-bar"
  }, (items ?? defaults).map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ticker-bar__item"
  }, /*#__PURE__*/React.createElement("span", null, t.sym), /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .8
    }
  }, t.px), /*#__PURE__*/React.createElement("span", {
    className: t.dir === "up" ? "bull" : "bear"
  }, t.dir === "up" ? "▲" : "▼", " ", t.d))));
}
Object.assign(window, {
  CandleStrip,
  ChartFrame,
  HeroChart,
  CornerMark,
  PlayGlyph,
  FaceP,
  TickerBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/Atoms.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/FB-X.jsx
try { (() => {
// Facebook (1200×630) and X.com (1600×900) — wide social cards.

function FbLinkShare() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1200,
      height: 630
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "44px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--solid",
    style: {
      fontSize: 13
    }
  }, "Curso \xB7 an\xE1lise t\xE9cnica"), /*#__PURE__*/React.createElement(CornerMark, {
    url: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      gap: 40,
      flex: 1,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 68,
      lineHeight: 0.95
    }
  }, "Mapa do ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "Trade.")), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 19,
      marginTop: 16,
      color: "var(--graphite-1)",
      maxWidth: 540
    }
  }, "38 aulas em 12 m\xF3dulos. Do b\xE1sico ao day trade profissional \u2014 guiado por traders que vivem do mercado."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: "flex",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-tile"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__n",
    style: {
      fontSize: 38,
      color: "var(--ink)"
    }
  }, "38"), /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__l",
    style: {
      fontSize: 11,
      color: "var(--graphite-2)"
    }
  }, "aulas")), /*#__PURE__*/React.createElement("div", {
    className: "stat-tile"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__n",
    style: {
      fontSize: 38,
      color: "var(--ink)"
    }
  }, "12"), /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__l",
    style: {
      fontSize: 11,
      color: "var(--graphite-2)"
    }
  }, "m\xF3dulos")), /*#__PURE__*/React.createElement("div", {
    className: "stat-tile"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__n",
    style: {
      fontSize: 38,
      color: "var(--bull)"
    }
  }, "\u2605 4,9"), /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__l",
    style: {
      fontSize: 11,
      color: "var(--graphite-2)"
    }
  }, "avalia\xE7\xE3o")))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "3px solid var(--ink)",
      background: "var(--ink)",
      borderRadius: 10,
      padding: 22,
      boxShadow: "10px 10px 0 var(--bull)"
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--paper)",
    grid: "rgba(247,245,240,0.15)"
  })))));
}
function FbArticle() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1200,
      height: 630
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      opacity: 0.18,
      display: "flex",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(CandleStrip, {
    count: 28,
    height: 400
  })), /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "44px 56px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill",
    style: {
      borderColor: "var(--paper)",
      color: "var(--paper)",
      fontSize: 13
    }
  }, "Blog \xB7 educacional"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: true
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 82,
      lineHeight: 0.95,
      color: "var(--paper)",
      marginTop: "auto",
      maxWidth: 980
    }
  }, "O que \xE9 ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "microestrutura"), /*#__PURE__*/React.createElement("br", null), "de mercado, e por que importa."), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 14,
      color: "rgba(247,245,240,0.6)"
    }
  }, "tradingplan.com.br/blog \xB7 8 min de leitura"), /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--bull",
    style: {
      fontSize: 13
    }
  }, "Ler agora \u2192"))));
}
function XPost() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1600,
      height: 900
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "70px 96px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--solid"
  }, "Magos do Mercado"), /*#__PURE__*/React.createElement(CornerMark, {
    url: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr",
      gap: 60,
      alignItems: "center",
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "quote-glyph",
    style: {
      fontSize: 200,
      lineHeight: 0.6
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("h2", {
    className: "post__title",
    style: {
      fontSize: 70,
      marginTop: -16,
      lineHeight: 1,
      maxWidth: 920
    }
  }, "N\xE3o personalize o mercado. Ele \xE9 ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "totalmente impessoal"), " \u2014 e n\xE3o se importa se voc\xEA ganha ou n\xE3o."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(FaceP, {
    size: 72,
    initials: "BK"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 26
    }
  }, "Bruce Kovner"), /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 14,
      color: "var(--graphite-2)"
    }
  }, "fundador \xB7 Caxton Associates")))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "3px solid var(--ink)",
      background: "var(--paper-pure)",
      borderRadius: 12,
      padding: 28,
      boxShadow: "12px 12px 0 var(--ink)"
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--ink)",
    grid: "var(--graphite-4)"
  })))));
}
function XEvent() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1600,
      height: 900
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "70px 96px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill",
    style: {
      borderColor: "var(--bear)",
      color: "var(--bear)",
      fontSize: 16
    }
  }, "\u25CF Ao vivo agora"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: true
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 130,
      lineHeight: 0.95,
      color: "var(--paper)",
      marginTop: 40
    }
  }, "DOLFUT rompe ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bear"
  }, "suporte"), " de 5.180."), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 28,
      color: "rgba(247,245,240,0.75)",
      marginTop: 28,
      maxWidth: 1180
    }
  }, "Pr\xF3ximas refer\xEAncias: 5.165 (m\xEDnima da semana) e 5.140 (LTA do m\xEAs). Acompanhe a leitura ao vivo na Comunidade SST."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement(TickerBar, {
    items: [{
      sym: "DOLFUT",
      px: "5.178,00",
      d: "-1,42%",
      dir: "dn"
    }, {
      sym: "WINFUT",
      px: "137.420",
      d: "-1,18%",
      dir: "dn"
    }, {
      sym: "IBOV",
      px: "128.610",
      d: "-0,47%",
      dir: "dn"
    }, {
      sym: "USDBRL",
      px: "5,1791",
      d: "+1,44%",
      dir: "up"
    }]
  }))));
}
Object.assign(window, {
  FbLinkShare,
  FbArticle,
  XPost,
  XEvent
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/FB-X.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/IG-Carousel.jsx
try { (() => {
// Instagram carousel — 1080×1080 slides (cover + content + CTA).

function CarouselCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1080
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "72px 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--tape"
  }, "5 erros do trader iniciante"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 150,
      lineHeight: 0.92,
      marginTop: "auto",
      color: "var(--paper)"
    }
  }, "5 erros", /*#__PURE__*/React.createElement("br", null), "que mant\xEAm", /*#__PURE__*/React.createElement("br", null), "voc\xEA nos", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl-bear"
  }, "90%.")), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: 50
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "carousel-step",
    style: {
      color: "rgba(247,245,240,0.7)"
    }
  }, "\u2501\u2501\u2501\u2501\u2501\u2501\u2501 01 / 06"), /*#__PURE__*/React.createElement("span", {
    className: "carousel-step",
    style: {
      color: "var(--paper)"
    }
  }, "arrasta \u2192"))));
}
function CarouselContent() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1080,
      height: 1080
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "72px 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 18,
      color: "var(--graphite-2)"
    }
  }, "5 erros do trader iniciante"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 32,
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__title",
    style: {
      fontSize: 220,
      lineHeight: 0.85,
      color: "var(--bull)"
    }
  }, "03"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "post__title",
    style: {
      fontSize: 70,
      marginTop: 14
    }
  }, "Operar sem", /*#__PURE__*/React.createElement("br", null), "di\xE1rio de trades."))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      padding: 28,
      background: "var(--paper-pure)",
      border: "3px solid var(--ink)",
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 24,
      color: "var(--ink)"
    }
  }, "Sem um registro escrito do ", /*#__PURE__*/React.createElement("strong", null, "porqu\xEA"), " de cada trade, voc\xEA repete os mesmos erros sem perceber. Voc\xEA n\xE3o consegue corrigir o que n\xE3o consegue medir.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30,
      padding: "20px 26px",
      background: "var(--ink)",
      color: "var(--paper)",
      borderRadius: 8,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "rgba(247,245,240,0.6)"
    }
  }, "O que fazer:"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 26
    }
  }, "Anote entrada, stop, alvo, motivo e ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bull)"
    }
  }, "resultado."))), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "carousel-step",
    style: {
      color: "var(--ink)"
    }
  }, "\u2501\u2501\u2501 \u25CF\u2501\u2501\u2501\u2501 04 / 06"), /*#__PURE__*/React.createElement("span", {
    className: "carousel-step",
    style: {
      color: "var(--ink)"
    }
  }, "arrasta \u2192"))));
}
function CarouselCTA() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--bull",
    style: {
      width: 1080,
      height: 1080
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill",
    style: {
      borderColor: "var(--ink)",
      background: "var(--ink)",
      color: "var(--paper)"
    }
  }, "06 \xB7 final"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 140,
      lineHeight: 0.95,
      marginTop: "auto"
    }
  }, "Quer fazer", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--ink)",
      color: "var(--bull)",
      padding: "0 18px"
    }
  }, "parte dos 10%?")), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 26,
      color: "var(--ink)",
      marginTop: 28,
      maxWidth: 880
    }
  }, "O ", /*#__PURE__*/React.createElement("strong", null, "Mapa do Trade"), " tem 38 aulas, \xE9 guiado por traders profissionais e est\xE1 aberto agora."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 50,
      padding: 32,
      background: "var(--ink)",
      color: "var(--paper)",
      borderRadius: 10,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 16,
      opacity: 0.6,
      textTransform: "uppercase",
      letterSpacing: "0.14em"
    }
  }, "link na bio"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 44,
      marginTop: 4
    }
  }, "tradingplan.com.br")), /*#__PURE__*/React.createElement("div", {
    className: "post__pill",
    style: {
      background: "var(--bull)",
      color: "var(--ink)",
      borderColor: "var(--paper)",
      fontSize: 18
    }
  }, "Aliste-se \u2192"))));
}
Object.assign(window, {
  CarouselCover,
  CarouselContent,
  CarouselCTA
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/IG-Carousel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/IG-Portrait.jsx
try { (() => {
// Instagram — portrait (1080×1350) feed posts.

function IgPortraitEbook() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1080,
      height: 1350
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--solid"
  }, "E-book \xB7 gratuito"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 60,
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 40,
      alignItems: "center",
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      color: "var(--paper)",
      borderRadius: 8,
      border: "4px solid var(--ink)",
      boxShadow: "16px 16px 0 var(--bull)",
      padding: 36,
      aspectRatio: "3/4",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 14,
      opacity: 0.6
    }
  }, "e-book / PDF"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 48,
      lineHeight: 0.95
    }
  }, "Padr\xF5es de Candlestick"), /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 14,
      marginTop: 12,
      color: "var(--bull)"
    }
  }, "edi\xE7\xE3o BR \xB7 2026")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/tp-logo-300x71-white.png",
    alt: "",
    style: {
      height: 22
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 90,
      lineHeight: 0.95
    }
  }, "30 padr\xF5es.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "Uma"), " refer\xEAncia."), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 22,
      marginTop: 22,
      color: "var(--graphite-1)"
    }
  }, "Manual completo dos padr\xF5es mais comuns: Hammer, Engulfing, Doji, Morning Star, Three Soldiers e mais."), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "26px 0 0",
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, ["28 páginas", "Exemplos reais em DOLFUT", "PDF · 4,2 MB"].map(x => /*#__PURE__*/React.createElement("li", {
    key: x,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      fontSize: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bull)",
      fontWeight: 700
    }
  }, "\u25AE"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ink)",
      fontWeight: 600
    }
  }, x)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48,
      padding: 28,
      background: "var(--ink)",
      color: "var(--paper)",
      borderRadius: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 14,
      opacity: 0.6,
      textTransform: "uppercase",
      letterSpacing: "0.14em"
    }
  }, "Baixe agora \xB7 link na bio"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 40,
      marginTop: 6
    }
  }, "tradingplan.com.br/ebooks")), /*#__PURE__*/React.createElement("div", {
    className: "post__pill post__pill--bull",
    style: {
      fontSize: 16
    }
  }, "Gr\xE1tis"))));
}
function IgPortraitStat() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1350
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      opacity: 0.18
    }
  }, /*#__PURE__*/React.createElement(CandleStrip, {
    count: 20,
    height: 400
  })), /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "80px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 18,
      color: "rgba(247,245,240,0.6)"
    }
  }, "Dados que ningu\xE9m te conta"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 84,
      color: "var(--paper)",
      marginTop: 44,
      lineHeight: 0.95,
      maxWidth: 880
    }
  }, "S\xF3 ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "10%"), " dos traders", /*#__PURE__*/React.createElement("br", null), " ganham dinheiro de forma consistente."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 64,
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 28
    }
  }, [{
    n: "90%",
    l: "Operam sem trading plan",
    c: "var(--bear)"
  }, {
    n: "62%",
    l: "Não medem o R:R antes da entrada",
    c: "var(--bear)"
  }, {
    n: "10%",
    l: "Estudam, planejam, anotam.",
    c: "var(--bull)"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.l,
    className: "stat-tile"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__n",
    style: {
      fontSize: 100,
      color: s.c
    }
  }, s.n), /*#__PURE__*/React.createElement("span", {
    className: "stat-tile__l",
    style: {
      fontSize: 16,
      color: "rgba(247,245,240,0.8)",
      marginTop: 8
    }
  }, s.l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 80
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--tape",
    style: {
      fontSize: 16
    }
  }, "Qual grupo voc\xEA est\xE1?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 46,
      color: "var(--paper)",
      marginTop: 18
    }
  }, "Aliste-se \xB7 Comunidade SST"))));
}
Object.assign(window, {
  IgPortraitEbook,
  IgPortraitStat
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/IG-Portrait.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/IG-Square.jsx
try { (() => {
// Instagram — square (1080×1080) posts.
// Designed at real pixel size; the design canvas scales to fit.

// 1. Big quote — Magos do Mercado
function IgSquareQuote() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1080
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "72px 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 18,
      color: "rgba(247,245,240,0.6)"
    }
  }, "Magos do Mercado \xB7 #08"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("span", {
    className: "quote-glyph",
    style: {
      marginTop: 24
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("p", {
    className: "post__title",
    style: {
      fontSize: 76,
      lineHeight: 1.02,
      color: "var(--paper)",
      maxWidth: 880,
      marginTop: -40
    }
  }, "N\xE3o personalize o mercado. Ele \xE9 totalmente impessoal e n\xE3o se importa se voc\xEA ganha dinheiro ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "ou n\xE3o.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      alignItems: "center",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(FaceP, {
    size: 92,
    initials: "BK",
    inv: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 30
    }
  }, "Bruce Kovner"), /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "rgba(247,245,240,0.6)"
    }
  }, "fundador \xB7 Caxton Associates")))));
}

// 2. Cheat sheet — Candlestick pattern
function IgSquareCheat() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post",
    style: {
      width: 1080,
      height: 1080,
      background: "var(--paper)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "60px 72px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--tape"
  }, "Cheat sheet \xB7 03/12"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("h2", {
    className: "post__title",
    style: {
      fontSize: 92,
      marginTop: 24
    }
  }, "Pin Bar de ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "revers\xE3o.")), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 22,
      marginTop: 14,
      color: "var(--graphite-1)",
      maxWidth: 760
    }
  }, "Corpo pequeno, pavio longo contra a tend\xEAncia atual. Sinal de exaust\xE3o \u2014 aten\xE7\xE3o redobrada nos pr\xF3ximos candles."), /*#__PURE__*/React.createElement("div", {
    style: {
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
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 400 360",
    preserveAspectRatio: "xMidYMid meet",
    style: {
      width: "100%",
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement("g", {
    stroke: "#D6D2C9",
    strokeWidth: "1",
    strokeDasharray: "3 6"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "90",
    x2: "400",
    y2: "90"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "180",
    x2: "400",
    y2: "180"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "270",
    x2: "400",
    y2: "270"
  })), /*#__PURE__*/React.createElement("g", {
    stroke: "#0E0E0E",
    strokeWidth: "4",
    strokeLinecap: "square"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "60",
    y1: "60",
    x2: "60",
    y2: "200"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "42",
    y: "80",
    width: "36",
    height: "100",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "130",
    y1: "120",
    x2: "130",
    y2: "260"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "112",
    y: "140",
    width: "36",
    height: "100",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "200",
    y1: "180",
    x2: "200",
    y2: "320"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "182",
    y: "200",
    width: "36",
    height: "100",
    fill: "#E22A22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "270",
    y1: "80",
    x2: "270",
    y2: "340"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "252",
    y: "290",
    width: "36",
    height: "40",
    fill: "#1FA938"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "340",
    y1: "180",
    x2: "340",
    y2: "290"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "322",
    y: "200",
    width: "36",
    height: "80",
    fill: "#1FA938"
  })), /*#__PURE__*/React.createElement("g", {
    fontFamily: "JetBrains Mono",
    fontSize: "14",
    fontWeight: "700",
    fill: "#0E0E0E"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "248",
    y: "50",
    width: "100",
    height: "22",
    fill: "#FFD84D",
    stroke: "#0E0E0E",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("text", {
    x: "298",
    y: "65",
    textAnchor: "middle"
  }, "PIN BAR"), /*#__PURE__*/React.createElement("line", {
    x1: "298",
    y1: "72",
    x2: "270",
    y2: "80",
    stroke: "#0E0E0E",
    strokeWidth: "2"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, [["1.", "Identifique a tendência prévia"], ["2.", "Pavio > 2× o corpo"], ["3.", "Confirmação no candle seguinte"], ["4.", "Stop atrás do pavio"]].map(([n, t]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: "flex",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 22,
      color: "var(--bull)"
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 19,
      color: "var(--ink)",
      fontWeight: 600
    }
  }, t))))), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "var(--graphite-2)"
    }
  }, "cheat-sheets \xB7 padr\xF5es de candlestick \xB7 12 cards"), /*#__PURE__*/React.createElement("span", {
    className: "carousel-step",
    style: {
      color: "var(--ink)"
    }
  }, "arrasta \u2192"))));
}

// 3. Course / module promo — "Aliste-se"
function IgSquareCourse() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1080
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      opacity: 0.5
    }
  }, /*#__PURE__*/React.createElement(CandleStrip, {
    count: 26,
    height: 140
  })), /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "120px 80px 80px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--bull",
    style: {
      alignSelf: "flex-start"
    }
  }, "Mapa do Trade \xB7 M\xF3dulo 02"), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 110,
      color: "var(--paper)",
      marginTop: 36,
      lineHeight: 0.95
    }
  }, "Candlesticks,", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bull)"
    }
  }, "pernas"), " e ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bear)"
    }
  }, "ciclos.")), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 24,
      color: "rgba(247,245,240,0.7)",
      marginTop: 28,
      maxWidth: 740
    }
  }, "A aula 07 est\xE1 liberada. Aprenda a ler for\xE7a e exaust\xE3o nos movimentos do pre\xE7o \u2014 sem f\xF3rmulas m\xE1gicas, sem promessas."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 18,
      color: "rgba(247,245,240,0.55)",
      textTransform: "uppercase",
      letterSpacing: "0.14em"
    }
  }, "Aula liberada"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 44,
      color: "var(--paper)",
      marginTop: 6
    }
  }, "tradingplan.com.br")), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  }))));
}

// 4. Daily tip — "Regra de ouro"
function IgSquareRule() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1080,
      height: 1080
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "72px 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 18,
      color: "var(--graphite-2)"
    }
  }, "Regra de ouro \xB7 14/30"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 360,
      lineHeight: 0.85,
      letterSpacing: "-0.04em",
      marginTop: 30,
      color: "var(--ink)"
    }
  }, "R:R"), /*#__PURE__*/React.createElement("h2", {
    className: "post__title",
    style: {
      fontSize: 64,
      marginTop: -10,
      lineHeight: 1
    }
  }, "Nunca opere setup com", /*#__PURE__*/React.createElement("br", null), "rela\xE7\xE3o ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "menor que 1:2.")), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 20,
      marginTop: 20,
      color: "var(--graphite-1)",
      maxWidth: 800
    }
  }, "Acertar 40% das opera\xE7\xF5es com R:R de 1:2 ainda \xE9 lucrativo. Acertar 70% com R:R de 1:0,8 n\xE3o \xE9. ", /*#__PURE__*/React.createElement("strong", null, "Fa\xE7a as contas antes da entrada.")), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "var(--graphite-2)"
    }
  }, "#tradingplan \xB7 #gestaoDeRisco"), /*#__PURE__*/React.createElement("span", {
    className: "carousel-step",
    style: {
      color: "var(--ink)"
    }
  }, "arrasta \u2192"))));
}
Object.assign(window, {
  IgSquareQuote,
  IgSquareCheat,
  IgSquareCourse,
  IgSquareRule
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/IG-Square.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/IG-Story.jsx
try { (() => {
// Instagram — Stories / Reels covers (1080×1920).

function IgStoryTip() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1080,
      height: 1920
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "180px 80px 110px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--solid",
    style: {
      alignSelf: "flex-start"
    }
  }, "Dica do dia \xB7 24.05"), /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 18,
      color: "var(--graphite-2)",
      marginTop: 8
    }
  }, "Trading Plan \xB7 @tradingplan_oficial")), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 160,
      lineHeight: 0.92,
      marginTop: 70
    }
  }, "Sem", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "plano,"), /*#__PURE__*/React.createElement("br", null), "sem", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl-bear"
  }, "trade.")), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 28,
      marginTop: 50,
      color: "var(--graphite-1)",
      maxWidth: 880
    }
  }, "Antes de abrir a posi\xE7\xE3o, escreva: entrada, stop, alvo, R:R e raz\xE3o do trade. Se faltar um, n\xE3o opere."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__pill post__pill--bull",
    style: {
      fontSize: 18
    }
  }, "\u25B2 Arraste para cima"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  }))));
}
function IgStoryCountdown() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1920
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: 0.32,
      padding: 80
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--paper)",
    grid: "rgba(247,245,240,0.18)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse at 50% 65%, rgba(14,14,14,0.0) 0%, rgba(14,14,14,0.85) 75%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "150px 80px 110px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill",
    style: {
      borderColor: "var(--bear)",
      color: "var(--bear)",
      fontSize: 16
    }
  }, "\u25CF Ao vivo \xB7 em breve"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 22,
      color: "var(--bull)"
    }
  }, "Morning Call \xB7 27 de maio"), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 130,
      lineHeight: 0.95,
      color: "var(--paper)",
      marginTop: 18
    }
  }, "Abertura", /*#__PURE__*/React.createElement("br", null), "do ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "DOLFUT.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 28,
      color: "rgba(247,245,240,0.7)",
      maxWidth: 920,
      marginTop: 28,
      lineHeight: 1.4
    }
  }, "An\xE1lise pr\xE9-preg\xE3o, leitura do book e cen\xE1rios para a sess\xE3o. Apenas para alistados da Comunidade SST."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 50,
      display: "flex",
      gap: 14
    }
  }, [["08", "D"], ["12", "H"], ["44", "M"], ["20", "S"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      width: 130,
      padding: "18px 0",
      border: "3px solid var(--paper)",
      borderRadius: 8,
      textAlign: "center",
      background: "rgba(247,245,240,0.06)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 56,
      color: "var(--paper)"
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    className: "post__mono",
    style: {
      fontSize: 14,
      color: "rgba(247,245,240,0.5)",
      marginTop: 2
    }
  }, l)))))));
}
function IgReelCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1920
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "150px 80px 110px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--bull",
    style: {
      fontSize: 18
    }
  }, "\u25B6 Reel \xB7 0:48"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 80
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 20,
      color: "rgba(247,245,240,0.6)"
    }
  }, "An\xE1lise r\xE1pida \xB7 DOLFUT"), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 170,
      lineHeight: 0.9,
      marginTop: 20,
      color: "var(--paper)"
    }
  }, "Por que ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "vendi"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--paper)"
    }
  }, "na m\xE1xima do dia."))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 80,
      background: "var(--paper)",
      color: "var(--ink)",
      border: "5px solid var(--paper)",
      borderRadius: 12,
      padding: 28,
      boxShadow: "12px 12px 0 var(--bull)"
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--ink)",
    grid: "var(--graphite-4)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 18
    }
  }, "DOLFUT \xB7 5min \xB7 24.05"), /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 18,
      color: "var(--bear)"
    }
  }, "\u25BC R:R 1:2,4"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__pill",
    style: {
      borderColor: "var(--paper)",
      color: "var(--paper)",
      fontSize: 18
    }
  }, "\u25BC Veja como \u25BC"))));
}
Object.assign(window, {
  IgStoryTip,
  IgStoryCountdown,
  IgReelCover
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/IG-Story.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/TT-YT.jsx
try { (() => {
// TikTok / YouTube Short covers (1080×1920) + YouTube thumbnails (1280×720).

function TikTokCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1080,
      height: 1920
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(14,14,14,0) 0%, rgba(14,14,14,0) 40%, rgba(14,14,14,0.85) 100%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 30,
      opacity: 0.32
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--paper)",
    grid: "rgba(247,245,240,0.18)"
  })), /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "150px 80px 200px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--tape",
    style: {
      fontSize: 18
    }
  }, "An\xE1lise em 60s"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__eyebrow",
    style: {
      fontSize: 22,
      color: "var(--bull)"
    }
  }, "#02 \xB7 Inside Bar"), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 200,
      lineHeight: 0.9,
      color: "var(--paper)",
      marginTop: 20
    }
  }, "O setup", /*#__PURE__*/React.createElement("br", null), "mais ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "simples"), /*#__PURE__*/React.createElement("br", null), "de operar.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 80,
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 36px",
      background: "var(--paper)",
      color: "var(--ink)",
      border: "5px solid var(--ink)",
      borderRadius: 12,
      boxShadow: "10px 10px 0 var(--bull)",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 36
    }
  }, "assista at\xE9 o fim \u2192"))));
}
function YtShortCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--bull",
    style: {
      width: 1080,
      height: 1920
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "150px 80px 200px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill",
    style: {
      borderColor: "var(--ink)",
      color: "var(--ink)",
      fontSize: 18
    }
  }, "Short \xB7 0:42"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 200,
      lineHeight: 0.9,
      marginTop: 80
    }
  }, "1 erro.", /*#__PURE__*/React.createElement("br", null), "R$ 1.200", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--ink)",
      color: "var(--bull)",
      padding: "0 18px"
    }
  }, "perdidos.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 60,
      padding: "28px 32px",
      background: "var(--paper)",
      border: "5px solid var(--ink)",
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 18,
      color: "var(--graphite-2)"
    }
  }, "14h21 \xB7 DOLFUT M5"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 38,
      marginTop: 6,
      color: "var(--ink)"
    }
  }, "Esqueci o stop. O mercado n\xE3o esquece nada.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      color: "var(--paper)",
      padding: "20px 38px",
      borderRadius: 999,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 32
    }
  }, "\u25BC aprenda comigo"))));
}
function YtThumbLesson() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1280,
      height: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: 0,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px 48px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--bull",
    style: {
      fontSize: 14
    }
  }, "Mapa do Trade \xB7 Aula 07"), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 96,
      lineHeight: 0.92,
      marginTop: 22,
      color: "var(--paper)"
    }
  }, "Como ler", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl-bull"
  }, "CANDLES"), /*#__PURE__*/React.createElement("br", null), "de verdade.")), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bull)",
      borderLeft: "5px solid var(--paper)",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 20,
      opacity: 0.4
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--ink)",
    grid: "rgba(14,14,14,0.2)"
  })), /*#__PURE__*/React.createElement("div", {
    className: "play-blob",
    style: {
      background: "var(--paper)",
      color: "var(--ink)",
      borderColor: "var(--ink)"
    }
  }, /*#__PURE__*/React.createElement(PlayGlyph, null))))));
}
function YtThumbAnalysis() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--paper",
    style: {
      width: 1280,
      height: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "36px 44px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--solid",
    style: {
      fontSize: 14
    }
  }, "An\xE1lise \xB7 DOLFUT \xB7 24.05"), /*#__PURE__*/React.createElement(CornerMark, {
    url: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.2fr",
      gap: 36,
      flex: 1,
      alignItems: "center",
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 92,
      lineHeight: 0.92
    }
  }, "O dia em que o ", /*#__PURE__*/React.createElement("span", {
    className: "hl-bear"
  }, "d\xF3lar"), " ENGANOU todo mundo."), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "4px solid var(--ink)",
      background: "var(--ink)",
      borderRadius: 10,
      padding: 24,
      boxShadow: "10px 10px 0 var(--bull)"
    }
  }, /*#__PURE__*/React.createElement(HeroChart, {
    fg: "var(--paper)",
    grid: "rgba(247,245,240,0.15)"
  }), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "var(--paper)"
    }
  }, "5.182,50"), /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "var(--bear)"
    }
  }, "\u25BC -1,42%")))), /*#__PURE__*/React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__mono",
    style: {
      fontSize: 16,
      color: "var(--graphite-2)"
    }
  }, "14:22 BRT \xB7 YouTube \xB7 @tradingplan"), /*#__PURE__*/React.createElement("span", {
    className: "post__pill",
    style: {
      background: "var(--bear)",
      color: "var(--paper)",
      borderColor: "var(--ink)",
      fontSize: 13
    }
  }, "\u25CF ao vivo"))));
}
function YtThumbTip() {
  return /*#__PURE__*/React.createElement("div", {
    className: "post post--ink",
    style: {
      width: 1280,
      height: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      opacity: 0.18,
      display: "flex",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(CandleStrip, {
    count: 26,
    height: 520
  })), /*#__PURE__*/React.createElement("div", {
    className: "post__safe",
    style: {
      padding: "44px 56px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "post__pill post__pill--tape",
    style: {
      fontSize: 14
    }
  }, "Dica r\xE1pida \xB7 02:14"), /*#__PURE__*/React.createElement(CornerMark, {
    inv: true,
    url: true
  })), /*#__PURE__*/React.createElement("h1", {
    className: "post__title",
    style: {
      fontSize: 130,
      lineHeight: 0.92,
      color: "var(--paper)",
      marginTop: "auto",
      maxWidth: 1080
    }
  }, "O ", /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--bull)",
      color: "var(--ink)",
      padding: "0 14px"
    }
  }, "STOP"), " que SALVOU minha conta."), /*#__PURE__*/React.createElement("p", {
    className: "post__lead",
    style: {
      fontSize: 22,
      color: "rgba(247,245,240,0.75)",
      marginTop: 20,
      maxWidth: 920
    }
  }, "Como eu defino o stop antes de cada opera\xE7\xE3o \u2014 m\xE9todo em 3 passos.")));
}
Object.assign(window, {
  TikTokCover,
  YtShortCover,
  YtThumbLesson,
  YtThumbAnalysis,
  YtThumbTip
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/TT-YT.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/design-canvas.jsx
try { (() => {
// DesignCanvas.jsx — Figma-ish design canvas wrapper
// Warm gray grid bg + Sections + Artboards + PostIt notes.
// Artboards are reorderable (grip-drag), deletable, labels/titles are
// inline-editable, and any artboard can be opened in a fullscreen focus
// overlay (←/→/Esc). State persists to a .design-canvas.state.json sidecar
// via the host bridge. No assets, no deps.
//
// Usage:
//   <DesignCanvas>
//     <DCSection id="onboarding" title="Onboarding" subtitle="First-run variants">
//       <DCArtboard id="a" label="A · Dusk" width={260} height={480}>…</DCArtboard>
//       <DCArtboard id="b" label="B · Minimal" width={260} height={480}>…</DCArtboard>
//     </DCSection>
//   </DesignCanvas>

const DC = {
  bg: '#f0eee9',
  grid: 'rgba(0,0,0,0.06)',
  label: 'rgba(60,50,40,0.7)',
  title: 'rgba(40,30,20,0.85)',
  subtitle: 'rgba(60,50,40,0.6)',
  postitBg: '#fef4a8',
  postitText: '#5a4a2a',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'
};

// One-time CSS injection (classes are dc-prefixed so they don't collide with
// the hosted design's own styles).
if (typeof document !== 'undefined' && !document.getElementById('dc-styles')) {
  const s = document.createElement('style');
  s.id = 'dc-styles';
  s.textContent = ['.dc-editable{cursor:text;outline:none;white-space:nowrap;border-radius:3px;padding:0 2px;margin:0 -2px}', '.dc-editable:focus{background:#fff;box-shadow:0 0 0 1.5px #c96442}', '[data-dc-slot]{transition:transform .18s cubic-bezier(.2,.7,.3,1)}', '[data-dc-slot].dc-dragging{transition:none;z-index:10;pointer-events:none}', '[data-dc-slot].dc-dragging .dc-card{box-shadow:0 12px 40px rgba(0,0,0,.25),0 0 0 2px #c96442;transform:scale(1.02)}',
  // isolation:isolate contains artboard content's z-indexes so a
  // z-indexed child (sticky navbar etc.) can't paint over .dc-header or
  // the .dc-menu popover that drops into the top of the card.
  '.dc-card{isolation:isolate;transition:box-shadow .15s,transform .15s}', '.dc-card *{scrollbar-width:none}', '.dc-card *::-webkit-scrollbar{display:none}',
  // Per-artboard header: grip + label on the left, delete/expand on the
  // right. Single flex row; when the artboard's on-screen width is too
  // narrow for both the label yields (ellipsis, then hidden entirely below
  // ~4ch via the container query) and the buttons stay on the row.
  '.dc-header{position:absolute;bottom:100%;left:-4px;margin-bottom:calc(4px * var(--dc-inv-zoom,1));z-index:2;', '  display:flex;align-items:center;container-type:inline-size}', '.dc-labelrow{display:flex;align-items:center;gap:4px;height:24px;flex:1 1 auto;min-width:0}', '.dc-grip{flex:0 0 auto;cursor:grab;display:flex;align-items:center;padding:5px 4px;border-radius:4px;transition:background .12s,opacity .12s}', '.dc-grip:hover{background:rgba(0,0,0,.08)}', '.dc-grip:active{cursor:grabbing}', '.dc-labeltext{flex:1 1 auto;min-width:0;cursor:pointer;border-radius:4px;padding:3px 6px;', '  display:flex;align-items:center;transition:background .12s;overflow:hidden}',
  // Below ~4ch of label room: hide the label entirely, and drop the grip to
  // hover-only (same reveal rule as .dc-btns) so a narrow header is clean
  // until the card is moused.
  '@container (max-width: 110px){', '  .dc-labeltext{display:none}', '  .dc-grip{opacity:0}', '  [data-dc-slot]:hover .dc-grip{opacity:1}', '}', '.dc-labeltext:hover{background:rgba(0,0,0,.05)}', '.dc-labeltext .dc-editable{overflow:hidden;text-overflow:ellipsis;max-width:100%}', '.dc-labeltext .dc-editable:focus{overflow:visible;text-overflow:clip}', '.dc-btns{flex:0 0 auto;margin-left:auto;display:flex;gap:2px;opacity:0;transition:opacity .12s}', '[data-dc-slot]:hover .dc-btns,.dc-btns:has(.dc-menu){opacity:1}', '.dc-expand,.dc-kebab{width:22px;height:22px;border-radius:5px;border:none;cursor:pointer;padding:0;', '  background:transparent;color:rgba(60,50,40,.7);display:flex;align-items:center;justify-content:center;', '  font:inherit;transition:background .12s,color .12s}', '.dc-expand:hover,.dc-kebab:hover{background:rgba(0,0,0,.06);color:#2a251f}',
  // Slot hosting an open menu floats above later siblings (which otherwise
  // paint on top — same z-index:auto, later DOM order) so the popup isn't
  // clipped by the next card.
  '[data-dc-slot]:has(.dc-menu){z-index:10}', '.dc-menu{position:absolute;top:100%;right:0;margin-top:4px;background:#fff;border-radius:8px;', '  box-shadow:0 8px 28px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05);padding:4px;min-width:160px;z-index:10}', '.dc-menu button{display:block;width:100%;padding:7px 10px;border:0;background:transparent;', '  border-radius:5px;font-family:inherit;font-size:13px;font-weight:500;line-height:1.2;', '  color:#29261b;cursor:pointer;text-align:left;transition:background .12s;white-space:nowrap}', '.dc-menu button:hover{background:rgba(0,0,0,.05)}', '.dc-menu hr{border:0;border-top:1px solid rgba(0,0,0,.08);margin:4px 2px}', '.dc-menu .dc-danger{color:#c96442}', '.dc-menu .dc-danger:hover{background:rgba(201,100,66,.1)}',
  // Chrome (titles / labels / buttons) counter-scales against the viewport
  // zoom so it stays a constant on-screen size. --dc-inv-zoom is set by
  // DCViewport on every transform update and inherits to all descendants —
  // any overlay inside the world (e.g. a TweaksPanel on an artboard) can use
  // it the same way.
  //
  // The header uses transform:scale (out-of-flow, so layout impact doesn't
  // matter) with its world-space width set to card-width / inv-zoom so that
  // after counter-scaling its on-screen width exactly matches the card's —
  // that's what lets the container query + text-overflow behave against the
  // card's visible edge at every zoom level.
  //
  // The section head uses CSS zoom instead of transform so its layout box
  // grows with the counter-scale, pushing the card row down — otherwise the
  // constant-screen-size title would overflow into the (shrinking) world-
  // space gap and overlap the artboard headers at low zoom.
  '.dc-header{width:calc((100% + 4px) / var(--dc-inv-zoom,1));', '  transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom left}', '.dc-sectionhead{zoom:var(--dc-inv-zoom,1)}'].join('\n');
  document.head.appendChild(s);
}
const DCCtx = React.createContext(null);

// Recursively unwrap React.Fragment so <>…</> grouping doesn't hide
// DCSection/DCArtboard children from the type-based walks below.
function dcFlatten(children) {
  const out = [];
  React.Children.forEach(children, c => {
    if (c && c.type === React.Fragment) out.push(...dcFlatten(c.props.children));else out.push(c);
  });
  return out;
}

// ─────────────────────────────────────────────────────────────
// DesignCanvas — stateful wrapper around the pan/zoom viewport.
// Owns runtime state (per-section order, renamed titles/labels, hidden
// artboards, focused artboard). Order/titles/labels/hidden persist to a
// .design-canvas.state.json
// sidecar next to the HTML. Reads go via plain fetch() so the saved
// arrangement is visible anywhere the HTML + sidecar are served together
// (omelette preview, direct link, downloaded zip). Writes go through the
// host's window.omelette bridge — editing requires the omelette runtime.
// Focus is ephemeral.
// ─────────────────────────────────────────────────────────────
const DC_STATE_FILE = '.design-canvas.state.json';
function DesignCanvas({
  children,
  minScale,
  maxScale,
  style
}) {
  const [state, setState] = React.useState({
    sections: {},
    focus: null
  });
  // Hold rendering until the sidecar read settles so the saved order/titles
  // appear on first paint (no source-order flash). didRead gates writes until
  // the read settles so the empty initial state can't clobber a slow read;
  // skipNextWrite suppresses the one echo-write that would otherwise follow
  // hydration.
  const [ready, setReady] = React.useState(false);
  const didRead = React.useRef(false);
  const skipNextWrite = React.useRef(false);
  React.useEffect(() => {
    let off = false;
    fetch('./' + DC_STATE_FILE).then(r => r.ok ? r.json() : null).then(saved => {
      if (off || !saved || !saved.sections) return;
      skipNextWrite.current = true;
      setState(s => ({
        ...s,
        sections: saved.sections
      }));
    }).catch(() => {}).finally(() => {
      didRead.current = true;
      if (!off) setReady(true);
    });
    const t = setTimeout(() => {
      if (!off) setReady(true);
    }, 150);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, []);
  React.useEffect(() => {
    if (!didRead.current) return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    const t = setTimeout(() => {
      window.omelette?.writeFile(DC_STATE_FILE, JSON.stringify({
        sections: state.sections
      })).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [state.sections]);

  // Build registries synchronously from children so FocusOverlay can read
  // them in the same render. Fragments are flattened; wrapping in other
  // elements still opts out of focus/reorder.
  const registry = {}; // slotId -> { sectionId, artboard }
  const sectionMeta = {}; // sectionId -> { title, subtitle, slotIds[] }
  const sectionOrder = [];
  dcFlatten(children).forEach(sec => {
    if (!sec || sec.type !== DCSection) return;
    const sid = sec.props.id ?? sec.props.title;
    if (!sid) return;
    sectionOrder.push(sid);
    const persisted = state.sections[sid] || {};
    const abs = [];
    dcFlatten(sec.props.children).forEach(ab => {
      if (!ab || ab.type !== DCArtboard) return;
      const aid = ab.props.id ?? ab.props.label;
      if (aid) abs.push([aid, ab]);
    });
    // hidden is scoped to one source revision — when the agent regenerates
    // (artboard-ID set changes), prior deletes don't apply to new content.
    const srcKey = abs.map(([k]) => k).join('\x1f');
    const hidden = persisted.srcKey === srcKey ? persisted.hidden || [] : [];
    const srcIds = [];
    abs.forEach(([aid, ab]) => {
      if (hidden.includes(aid)) return;
      registry[`${sid}/${aid}`] = {
        sectionId: sid,
        artboard: ab
      };
      srcIds.push(aid);
    });
    const kept = (persisted.order || []).filter(k => srcIds.includes(k));
    sectionMeta[sid] = {
      title: persisted.title ?? sec.props.title,
      subtitle: sec.props.subtitle,
      slotIds: [...kept, ...srcIds.filter(k => !kept.includes(k))]
    };
  });
  const api = React.useMemo(() => ({
    state,
    section: id => state.sections[id] || {},
    patchSection: (id, p) => setState(s => ({
      ...s,
      sections: {
        ...s.sections,
        [id]: {
          ...s.sections[id],
          ...(typeof p === 'function' ? p(s.sections[id] || {}) : p)
        }
      }
    })),
    setFocus: slotId => setState(s => ({
      ...s,
      focus: slotId
    }))
  }), [state]);

  // Esc exits focus; any outside pointerdown commits an in-progress rename.
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') api.setFocus(null);
    };
    const onPd = e => {
      const ae = document.activeElement;
      if (ae && ae.isContentEditable && !ae.contains(e.target)) ae.blur();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPd, true);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPd, true);
    };
  }, [api]);
  return /*#__PURE__*/React.createElement(DCCtx.Provider, {
    value: api
  }, /*#__PURE__*/React.createElement(DCViewport, {
    minScale: minScale,
    maxScale: maxScale,
    style: style
  }, ready && children), state.focus && registry[state.focus] && /*#__PURE__*/React.createElement(DCFocusOverlay, {
    entry: registry[state.focus],
    sectionMeta: sectionMeta,
    sectionOrder: sectionOrder
  }));
}

// ─────────────────────────────────────────────────────────────
// DCViewport — transform-based pan/zoom (internal)
//
// Input mapping (Figma-style):
//   • trackpad pinch  → zoom   (ctrlKey wheel; Safari gesture* events)
//   • trackpad scroll → pan    (two-finger)
//   • mouse wheel     → zoom   (notched; distinguished from trackpad scroll)
//   • middle-drag / primary-drag-on-bg → pan
//
// Transform state lives in a ref and is written straight to the DOM
// (translate3d + will-change) so wheel ticks don't go through React —
// keeps pans at 60fps on dense canvases.
// ─────────────────────────────────────────────────────────────
function DCViewport({
  children,
  minScale = 0.1,
  maxScale = 8,
  style = {}
}) {
  const vpRef = React.useRef(null);
  const worldRef = React.useRef(null);
  const tf = React.useRef({
    x: 0,
    y: 0,
    scale: 1
  });
  // Persist viewport across reloads so the user lands back where they were
  // after an agent edit or browser refresh. The sandbox origin is already
  // per-project; pathname keeps multiple canvas files in one project apart.
  const tfKey = 'dc-viewport:' + location.pathname;
  const saveT = React.useRef(0);
  const lastPostedScale = React.useRef();
  const apply = React.useCallback(() => {
    const {
      x,
      y,
      scale
    } = tf.current;
    const el = worldRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    // Exposed for zoom-invariant chrome (labels, buttons, TweaksPanel).
    el.style.setProperty('--dc-inv-zoom', String(1 / scale));
    // Keep the host toolbar's % readout in sync with the canvas scale. Pan
    // ticks leave scale unchanged — skip the cross-frame post for those.
    if (lastPostedScale.current !== scale) {
      lastPostedScale.current = scale;
      window.parent.postMessage({
        type: '__dc_zoom',
        scale
      }, '*');
    }
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => {
      try {
        localStorage.setItem(tfKey, JSON.stringify(tf.current));
      } catch {}
    }, 200);
  }, [tfKey]);
  React.useLayoutEffect(() => {
    const flush = () => {
      clearTimeout(saveT.current);
      try {
        localStorage.setItem(tfKey, JSON.stringify(tf.current));
      } catch {}
    };
    try {
      const s = JSON.parse(localStorage.getItem(tfKey) || 'null');
      if (s && Number.isFinite(s.x) && Number.isFinite(s.y) && Number.isFinite(s.scale)) {
        tf.current = {
          x: s.x,
          y: s.y,
          scale: Math.min(maxScale, Math.max(minScale, s.scale))
        };
        apply();
      }
    } catch {}
    // Flush on pagehide and unmount so a reload within the 200ms debounce
    // window doesn't drop the last pan/zoom.
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, []);
  React.useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;
    const zoomAt = (cx, cy, factor) => {
      const r = vp.getBoundingClientRect();
      const px = cx - r.left,
        py = cy - r.top;
      const t = tf.current;
      const next = Math.min(maxScale, Math.max(minScale, t.scale * factor));
      const k = next / t.scale;
      // --dc-inv-zoom consumers (.dc-sectionhead's CSS zoom, each section's
      // marginBottom) reflow on every scale change, vertically shifting the
      // world layout — so a world point mathematically pinned under the cursor
      // drifts as you zoom (content creeps up on zoom-in, down on zoom-out).
      // Anchor the DOM element under the cursor instead: record its screen Y,
      // apply the transform + --dc-inv-zoom, then cancel whatever vertical
      // drift the reflow introduced so it stays put on screen.
      let marker = null,
        markerY0 = 0;
      if (k !== 1) {
        const hit = document.elementFromPoint(cx, cy);
        marker = hit && hit.closest ? hit.closest('[data-dc-slot],[data-dc-section]') : null;
        if (marker) markerY0 = marker.getBoundingClientRect().top;
      }
      // keep the world point under the cursor fixed
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.scale = next;
      apply();
      if (marker) {
        // A pure zoom around (cx, cy) maps screen Y → cy + (Y - cy) * k. Any
        // departure after the --dc-inv-zoom reflow is the layout drift.
        const drift = marker.getBoundingClientRect().top - (cy + (markerY0 - cy) * k);
        if (Math.abs(drift) > 0.1) {
          t.y -= drift;
          apply();
        }
      }
    };

    // Mouse-wheel vs trackpad-scroll heuristic. A physical wheel sends
    // line-mode deltas (Firefox) or large integer pixel deltas with no X
    // component (Chrome/Safari, typically multiples of 100/120). Trackpad
    // two-finger scroll sends small/fractional pixel deltas, often with
    // non-zero deltaX. ctrlKey is set by the browser for trackpad pinch.
    const isMouseWheel = e => e.deltaMode !== 0 || e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 40;
    const onWheel = e => {
      e.preventDefault();
      if (isGesturing) return; // Safari: gesture* owns the pinch — discard concurrent wheels
      if ((e.ctrlKey || e.metaKey) && !isMouseWheel(e)) {
        // trackpad pinch, or ctrl/cmd + smooth-scroll mouse. Notched
        // wheels fall through to the fixed-step branch below.
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else if (isMouseWheel(e)) {
        // notched mouse wheel — fixed-ratio step per click
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
      } else {
        // trackpad two-finger scroll — pan
        tf.current.x -= e.deltaX;
        tf.current.y -= e.deltaY;
        apply();
      }
    };

    // Safari sends native gesture* events for trackpad pinch with a smooth
    // e.scale; preferring these over the ctrl+wheel fallback gives a much
    // better feel there. No-ops on other browsers. Safari also fires
    // ctrlKey wheel events during the same pinch — isGesturing makes
    // onWheel drop those entirely so they neither zoom nor pan.
    let gsBase = 1;
    let isGesturing = false;
    const onGestureStart = e => {
      e.preventDefault();
      isGesturing = true;
      gsBase = tf.current.scale;
    };
    const onGestureChange = e => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, gsBase * e.scale / tf.current.scale);
    };
    const onGestureEnd = e => {
      e.preventDefault();
      isGesturing = false;
    };

    // Drag-pan: middle button anywhere, or primary button on canvas
    // background (anything that isn't an artboard or an inline editor).
    let drag = null;
    const onPointerDown = e => {
      const onBg = !e.target.closest('[data-dc-slot], .dc-editable');
      if (!(e.button === 1 || e.button === 0 && onBg)) return;
      e.preventDefault();
      vp.setPointerCapture(e.pointerId);
      drag = {
        id: e.pointerId,
        lx: e.clientX,
        ly: e.clientY
      };
      vp.style.cursor = 'grabbing';
    };
    const onPointerMove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      tf.current.x += e.clientX - drag.lx;
      tf.current.y += e.clientY - drag.ly;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      apply();
    };
    const onPointerUp = e => {
      if (!drag || e.pointerId !== drag.id) return;
      vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.style.cursor = '';
    };

    // Host-driven zoom (toolbar % menu). Zooms around viewport centre so the
    // visible midpoint stays fixed — matching the host's iframe-zoom feel.
    const onHostMsg = e => {
      const d = e.data;
      if (d && d.type === '__dc_set_zoom' && typeof d.scale === 'number') {
        const r = vp.getBoundingClientRect();
        zoomAt(r.left + r.width / 2, r.top + r.height / 2, d.scale / tf.current.scale);
      } else if (d && d.type === '__dc_probe') {
        // Host's [readyGen] reset asks whether a canvas is present; it
        // fires on the iframe's native 'load', which for canvases with
        // images/fonts is after our mount-time announce, so re-announce.
        // Clear the pan-tick guard so apply() re-posts the current scale
        // even if it's unchanged — the host just reset dcScale to 1.
        window.parent.postMessage({
          type: '__dc_present'
        }, '*');
        lastPostedScale.current = undefined;
        apply();
      }
    };
    window.addEventListener('message', onHostMsg);
    // Announce canvas mode so the host toolbar proxies its % control here
    // instead of scaling the iframe element (which would just shrink the
    // viewport window of an infinite canvas). The apply() that follows emits
    // the initial __dc_zoom so the toolbar % is correct before first pinch.
    // lastPostedScale reset mirrors the __dc_probe handler: the layout
    // effect's restore-path apply() may already have posted the restored
    // scale (before __dc_present), so clear the guard to re-post it in order.
    window.parent.postMessage({
      type: '__dc_present'
    }, '*');
    lastPostedScale.current = undefined;
    apply();
    vp.addEventListener('wheel', onWheel, {
      passive: false
    });
    vp.addEventListener('gesturestart', onGestureStart, {
      passive: false
    });
    vp.addEventListener('gesturechange', onGestureChange, {
      passive: false
    });
    vp.addEventListener('gestureend', onGestureEnd, {
      passive: false
    });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('message', onHostMsg);
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('gesturestart', onGestureStart);
      vp.removeEventListener('gesturechange', onGestureChange);
      vp.removeEventListener('gestureend', onGestureEnd);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
    };
  }, [apply, minScale, maxScale]);
  const gridSvg = `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='${encodeURIComponent(DC.grid)}' stroke-width='1'/%3E%3C/svg%3E")`;
  return /*#__PURE__*/React.createElement("div", {
    ref: vpRef,
    className: "design-canvas",
    style: {
      height: '100vh',
      width: '100vw',
      background: DC.bg,
      overflow: 'hidden',
      overscrollBehavior: 'none',
      touchAction: 'none',
      position: 'relative',
      fontFamily: DC.font,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: worldRef,
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      transformOrigin: '0 0',
      willChange: 'transform',
      width: 'max-content',
      minWidth: '100%',
      minHeight: '100%',
      padding: '60px 0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -6000,
      backgroundImage: gridSvg,
      backgroundSize: '120px 120px',
      pointerEvents: 'none',
      zIndex: -1
    }
  }), children));
}

// ─────────────────────────────────────────────────────────────
// DCSection — editable title + h-row of artboards in persisted order
// ─────────────────────────────────────────────────────────────
function DCSection({
  id,
  title,
  subtitle,
  children,
  gap = 48
}) {
  const ctx = React.useContext(DCCtx);
  const sid = id ?? title;
  const all = React.Children.toArray(dcFlatten(children));
  const artboards = all.filter(c => c && c.type === DCArtboard);
  const rest = all.filter(c => !(c && c.type === DCArtboard));
  const sec = ctx && sid && ctx.section(sid) || {};
  // Must match DesignCanvas's srcKey computation exactly (it filters falsy
  // IDs), or onDelete persists a srcKey that DesignCanvas never recognizes.
  const allIds = artboards.map(a => a.props.id ?? a.props.label).filter(Boolean);
  const srcKey = allIds.join('\x1f');
  const hidden = sec.srcKey === srcKey ? sec.hidden || [] : [];
  const srcOrder = allIds.filter(k => !hidden.includes(k));
  const order = React.useMemo(() => {
    const kept = (sec.order || []).filter(k => srcOrder.includes(k));
    return [...kept, ...srcOrder.filter(k => !kept.includes(k))];
  }, [sec.order, srcOrder.join('|')]);
  const byId = Object.fromEntries(artboards.map(a => [a.props.id ?? a.props.label, a]));

  // marginBottom counter-scales so the on-screen gap between sections stays
  // constant — otherwise at low zoom the (world-space) gap collapses while
  // the screen-constant sectionhead below it doesn't, and the title reads as
  // belonging to the section above. paddingBottom below is just enough for
  // the 24px artboard-header (abs-positioned above each card) plus ~8px, so
  // the title sits tight against its own row at every zoom.
  return /*#__PURE__*/React.createElement("div", {
    "data-dc-section": sid,
    style: {
      marginBottom: 'calc(80px * var(--dc-inv-zoom, 1))',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-sectionhead",
    style: {
      paddingBottom: 36
    }
  }, /*#__PURE__*/React.createElement(DCEditable, {
    tag: "div",
    value: sec.title ?? title,
    onChange: v => ctx && sid && ctx.patchSection(sid, {
      title: v
    }),
    style: {
      fontSize: 28,
      fontWeight: 600,
      color: DC.title,
      letterSpacing: -0.4,
      marginBottom: 6,
      display: 'inline-block'
    }
  }), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: DC.subtitle
    }
  }, subtitle))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap,
      padding: '0 60px',
      alignItems: 'flex-start',
      width: 'max-content'
    }
  }, order.map(k => /*#__PURE__*/React.createElement(DCArtboardFrame, {
    key: k,
    sectionId: sid,
    artboard: byId[k],
    order: order,
    label: (sec.labels || {})[k] ?? byId[k].props.label,
    onRename: v => ctx && ctx.patchSection(sid, x => ({
      labels: {
        ...x.labels,
        [k]: v
      }
    })),
    onReorder: next => ctx && ctx.patchSection(sid, {
      order: next
    }),
    onDelete: () => ctx && ctx.patchSection(sid, x => ({
      hidden: [...(x.srcKey === srcKey ? x.hidden || [] : []), k],
      srcKey
    })),
    onFocus: () => ctx && ctx.setFocus(`${sid}/${k}`)
  }))), rest);
}

// DCArtboard — marker; rendered by DCArtboardFrame via DCSection.
function DCArtboard() {
  return null;
}

// Per-artboard export (kind: 'png' | 'html'). Both paths share the same
// self-contained clone: computed styles baked in, @font-face / <img> /
// inline-style background-image urls inlined as data URIs. PNG wraps the
// clone in foreignObject→canvas at 3× the artboard's natural width×height
// (same pipeline the host uses for page captures); HTML wraps it in a
// minimal standalone document. Both are independent of viewport zoom.
async function dcExport(node, w, h, name, kind) {
  try {
    await document.fonts.ready;
  } catch {}
  const toDataURL = url => fetch(url).then(r => r.blob()).then(b => new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => res(url);
    fr.readAsDataURL(b);
  })).catch(() => url);

  // Collect @font-face rules. ss.cssRules throws SecurityError on
  // cross-origin sheets (e.g. fonts.googleapis.com) — in that case fetch
  // the CSS text directly (those endpoints send ACAO:*) and regex-extract
  // the blocks. @import and @media/@supports are walked so nested
  // @font-face rules aren't missed.
  const fontRules = [],
    pending = [],
    seen = new Set();
  const scrapeCss = href => {
    if (seen.has(href)) return;
    seen.add(href);
    pending.push(fetch(href).then(r => r.text()).then(css => {
      for (const m of css.match(/@font-face\s*{[^}]*}/g) || []) fontRules.push({
        css: m,
        base: href
      });
      for (const m of css.matchAll(/@import\s+(?:url\()?['"]?([^'")\s;]+)/g)) scrapeCss(new URL(m[1], href).href);
    }).catch(() => {}));
  };
  const walk = (rules, base) => {
    for (const r of rules) {
      if (r.type === CSSRule.FONT_FACE_RULE) fontRules.push({
        css: r.cssText,
        base
      });else if (r.type === CSSRule.IMPORT_RULE && r.styleSheet) {
        const ibase = r.styleSheet.href || base;
        try {
          walk(r.styleSheet.cssRules, ibase);
        } catch {
          scrapeCss(ibase);
        }
      } else if (r.cssRules) walk(r.cssRules, base);
    }
  };
  for (const ss of document.styleSheets) {
    const base = ss.href || location.href;
    try {
      walk(ss.cssRules, base);
    } catch {
      if (ss.href) scrapeCss(ss.href);
    }
  }
  while (pending.length) await pending.shift();
  const fontCss = (await Promise.all(fontRules.map(async rule => {
    let out = rule.css,
      m;
    const re = /url\((['"]?)([^'")]+)\1\)/g;
    while (m = re.exec(rule.css)) {
      if (m[2].indexOf('data:') === 0) continue;
      let abs;
      try {
        abs = new URL(m[2], rule.base).href;
      } catch {
        continue;
      }
      out = out.split(m[0]).join('url("' + (await toDataURL(abs)) + '")');
    }
    return out;
  }))).join('\n');
  const cloneStyled = src => {
    if (src.nodeType === 8 || src.nodeType === 1 && src.tagName === 'SCRIPT') return document.createTextNode('');
    const dst = src.cloneNode(false);
    if (src.nodeType === 1) {
      const cs = getComputedStyle(src);
      let txt = '';
      for (let i = 0; i < cs.length; i++) txt += cs[i] + ':' + cs.getPropertyValue(cs[i]) + ';';
      dst.setAttribute('style', txt + 'animation:none;transition:none;');
      if (src.tagName === 'CANVAS') try {
        const im = document.createElement('img');
        im.src = src.toDataURL();
        im.setAttribute('style', txt);
        return im;
      } catch {}
    }
    for (let c = src.firstChild; c; c = c.nextSibling) dst.appendChild(cloneStyled(c));
    return dst;
  };
  const clone = cloneStyled(node);
  clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  // Drop the card's own shadow/radius so the export is a flush w×h rect;
  // the artboard's own background (if any) is already in the computed style.
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';
  const jobs = [];
  clone.querySelectorAll('img').forEach(el => {
    const s = el.getAttribute('src');
    if (s && s.indexOf('data:') !== 0) jobs.push(toDataURL(el.src).then(d => el.setAttribute('src', d)));
  });
  [clone, ...clone.querySelectorAll('*')].forEach(el => {
    const bg = el.style.backgroundImage;
    if (!bg) return;
    let m;
    const re = /url\(["']?([^"')]+)["']?\)/g;
    while (m = re.exec(bg)) {
      const tok = m[0],
        url = m[1];
      if (url.indexOf('data:') === 0) continue;
      jobs.push(toDataURL(url).then(d => {
        el.style.backgroundImage = el.style.backgroundImage.split(tok).join('url("' + d + '")');
      }));
    }
  });
  await Promise.all(jobs);
  const xml = new XMLSerializer().serializeToString(clone);
  const save = (blob, ext) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + '.' + ext;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  if (kind === 'html') {
    const html = '<!doctype html><html><head><meta charset="utf-8"><title>' + name + '</title>' + (fontCss ? '<style>' + fontCss + '</style>' : '') + '</head><body style="margin:0">' + xml + '</body></html>';
    return save(new Blob([html], {
      type: 'text/html'
    }), 'html');
  }

  // PNG: the SVG's own width/height must be the output resolution — an
  // <img>-loaded SVG rasterizes at its intrinsic size, so sizing it at 1×
  // and ctx.scale()-ing up would just upscale a 1× bitmap. viewBox maps the
  // w×h foreignObject onto the px·w × px·h SVG canvas so the browser renders
  // the HTML at full resolution.
  const px = 3;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w * px + '" height="' + h * px + '" viewBox="0 0 ' + w + ' ' + h + '"><foreignObject width="' + w + '" height="' + h + '">' + (fontCss ? '<style><![CDATA[' + fontCss + ']]></style>' : '') + xml + '</foreignObject></svg>';
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = () => rej(new Error('svg load failed'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
  const cv = document.createElement('canvas');
  cv.width = w * px;
  cv.height = h * px;
  cv.getContext('2d').drawImage(img, 0, 0);
  cv.toBlob(blob => save(blob, 'png'), 'image/png');
}
function DCArtboardFrame({
  sectionId,
  artboard,
  label,
  order,
  onRename,
  onReorder,
  onFocus,
  onDelete
}) {
  const {
    id: rawId,
    label: rawLabel,
    width = 260,
    height = 480,
    children,
    style = {}
  } = artboard.props;
  const id = rawId ?? rawLabel;
  const ref = React.useRef(null);
  const cardRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);

  // ⋯ menu: close on any outside pointerdown. Two-click delete lives inside
  // the menu — first click arms the row, second commits; closing disarms.
  React.useEffect(() => {
    if (!menuOpen) {
      setConfirming(false);
      return;
    }
    const off = e => {
      if (!menuRef.current || !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', off, true);
    return () => document.removeEventListener('pointerdown', off, true);
  }, [menuOpen]);
  const doExport = kind => {
    setMenuOpen(false);
    if (!cardRef.current) return;
    const name = String(label || id || 'artboard').replace(/[^\w\s.-]+/g, '_');
    dcExport(cardRef.current, width, height, name, kind).catch(e => console.error('[design-canvas] export failed:', e));
  };

  // Live drag-reorder: dragged card sticks to cursor; siblings slide into
  // their would-be slots in real time via transforms. DOM order only
  // changes on drop.
  const onGripDown = e => {
    e.preventDefault();
    e.stopPropagation();
    const me = ref.current;
    // translateX is applied in local (pre-scale) space but pointer deltas and
    // getBoundingClientRect().left are screen-space — divide by the viewport's
    // current scale so the dragged card tracks the cursor at any zoom level.
    const scale = me.getBoundingClientRect().width / me.offsetWidth || 1;
    const peers = Array.from(document.querySelectorAll(`[data-dc-section="${sectionId}"] [data-dc-slot]`));
    const homes = peers.map(el => ({
      el,
      id: el.dataset.dcSlot,
      x: el.getBoundingClientRect().left
    }));
    const slotXs = homes.map(h => h.x);
    const startIdx = order.indexOf(id);
    const startX = e.clientX;
    let liveOrder = order.slice();
    me.classList.add('dc-dragging');
    const layout = () => {
      for (const h of homes) {
        if (h.id === id) continue;
        const slot = liveOrder.indexOf(h.id);
        h.el.style.transform = `translateX(${(slotXs[slot] - h.x) / scale}px)`;
      }
    };
    const move = ev => {
      const dx = ev.clientX - startX;
      me.style.transform = `translateX(${dx / scale}px)`;
      const cur = homes[startIdx].x + dx;
      let nearest = 0,
        best = Infinity;
      for (let i = 0; i < slotXs.length; i++) {
        const d = Math.abs(slotXs[i] - cur);
        if (d < best) {
          best = d;
          nearest = i;
        }
      }
      if (liveOrder.indexOf(id) !== nearest) {
        liveOrder = order.filter(k => k !== id);
        liveOrder.splice(nearest, 0, id);
        layout();
      }
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const finalSlot = liveOrder.indexOf(id);
      me.classList.remove('dc-dragging');
      me.style.transform = `translateX(${(slotXs[finalSlot] - homes[startIdx].x) / scale}px)`;
      // After the settle transition, kill transitions + clear transforms +
      // commit the reorder in the same frame so there's no visual snap-back.
      setTimeout(() => {
        for (const h of homes) {
          h.el.style.transition = 'none';
          h.el.style.transform = '';
        }
        if (liveOrder.join('|') !== order.join('|')) onReorder(liveOrder);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const h of homes) h.el.style.transition = '';
        }));
      }, 180);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    "data-dc-slot": id,
    style: {
      position: 'relative',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-header",
    "data-omelette-chrome": "",
    style: {
      color: DC.label
    },
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-labelrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-grip",
    onPointerDown: onGripDown,
    title: "Drag to reorder"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "13",
    viewBox: "0 0 9 13",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "11",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "11",
    r: "1.1"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-labeltext",
    onClick: onFocus,
    title: "Click to focus"
  }, /*#__PURE__*/React.createElement(DCEditable, {
    value: label,
    onChange: onRename,
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: DC.label,
      lineHeight: 1
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-btns"
  }, /*#__PURE__*/React.createElement("div", {
    ref: menuRef,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "dc-kebab",
    title: "More",
    onClick: () => setMenuOpen(o => !o)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2.5",
    cy: "6",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9.5",
    cy: "6",
    r: "1.1"
  }))), menuOpen && /*#__PURE__*/React.createElement("div", {
    className: "dc-menu",
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => doExport('png')
  }, "Download PNG"), /*#__PURE__*/React.createElement("button", {
    onClick: () => doExport('html')
  }, "Download HTML"), /*#__PURE__*/React.createElement("hr", null), /*#__PURE__*/React.createElement("button", {
    className: "dc-danger",
    onClick: () => {
      if (confirming) {
        setMenuOpen(false);
        onDelete();
      } else setConfirming(true);
    }
  }, confirming ? 'Click again to delete' : 'Delete'))), /*#__PURE__*/React.createElement("button", {
    className: "dc-expand",
    onClick: onFocus,
    title: "Focus"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 1h4v4M5 11H1V7M11 1L7.5 4.5M1 11l3.5-3.5"
  }))))), /*#__PURE__*/React.createElement("div", {
    ref: cardRef,
    className: "dc-card",
    style: {
      borderRadius: 2,
      boxShadow: '0 1px 3px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.06)',
      overflow: 'hidden',
      width,
      height,
      background: '#fff',
      ...style
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb',
      fontSize: 13,
      fontFamily: DC.font
    }
  }, id)));
}

// Inline rename — commits on blur or Enter.
function DCEditable({
  value,
  onChange,
  style,
  tag = 'span',
  onClick
}) {
  const T = tag;
  return /*#__PURE__*/React.createElement(T, {
    className: "dc-editable",
    contentEditable: true,
    suppressContentEditableWarning: true,
    onClick: onClick,
    onPointerDown: e => e.stopPropagation(),
    onBlur: e => onChange && onChange(e.currentTarget.textContent),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.currentTarget.blur();
      }
    },
    style: style
  }, value);
}

// ─────────────────────────────────────────────────────────────
// Focus mode — overlay one artboard; ←/→ within section, ↑/↓ across
// sections, Esc or backdrop click to exit.
// ─────────────────────────────────────────────────────────────
function DCFocusOverlay({
  entry,
  sectionMeta,
  sectionOrder
}) {
  const ctx = React.useContext(DCCtx);
  const {
    sectionId,
    artboard
  } = entry;
  const sec = ctx.section(sectionId);
  const meta = sectionMeta[sectionId];
  const peers = meta.slotIds;
  const aid = artboard.props.id ?? artboard.props.label;
  const idx = peers.indexOf(aid);
  const secIdx = sectionOrder.indexOf(sectionId);
  const go = d => {
    const n = peers[(idx + d + peers.length) % peers.length];
    if (n) ctx.setFocus(`${sectionId}/${n}`);
  };
  const goSection = d => {
    // Sections whose artboards are all deleted have slotIds:[] — step past
    // them to the next non-empty section so ↑/↓ doesn't dead-end.
    const n = sectionOrder.length;
    for (let i = 1; i < n; i++) {
      const ns = sectionOrder[((secIdx + d * i) % n + n) % n];
      const first = sectionMeta[ns] && sectionMeta[ns].slotIds[0];
      if (first) {
        ctx.setFocus(`${ns}/${first}`);
        return;
      }
    }
  };
  React.useEffect(() => {
    const k = e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        goSection(-1);
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        goSection(1);
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  });
  const {
    width = 260,
    height = 480,
    children
  } = artboard.props;
  const [vp, setVp] = React.useState({
    w: window.innerWidth,
    h: window.innerHeight
  });
  React.useEffect(() => {
    const r = () => setVp({
      w: window.innerWidth,
      h: window.innerHeight
    });
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  const scale = Math.max(0.1, Math.min((vp.w - 200) / width, (vp.h - 260) / height, 2));
  const [ddOpen, setDd] = React.useState(false);
  const Arrow = ({
    dir,
    onClick
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onClick();
    },
    style: {
      position: 'absolute',
      top: '50%',
      [dir]: 28,
      transform: 'translateY(-50%)',
      border: 'none',
      background: 'rgba(255,255,255,.08)',
      color: 'rgba(255,255,255,.9)',
      width: 44,
      height: 44,
      borderRadius: 22,
      fontSize: 18,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .15s'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.18)',
    onMouseLeave: e => e.currentTarget.style.background = 'rgba(255,255,255,.08)'
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: dir === 'left' ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'
  })));

  // Portal to body so position:fixed is the real viewport regardless of any
  // transform on DesignCanvas's ancestors (including the canvas zoom itself).
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    onClick: () => ctx.setFocus(null),
    onWheel: e => e.preventDefault(),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(24,20,16,.6)',
      backdropFilter: 'blur(14px)',
      fontFamily: DC.font,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 72,
      display: 'flex',
      alignItems: 'flex-start',
      padding: '16px 20px 0',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setDd(o => !o),
    style: {
      border: 'none',
      background: 'transparent',
      color: '#fff',
      cursor: 'pointer',
      padding: '6px 8px',
      borderRadius: 6,
      textAlign: 'left',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: -0.3
    }
  }, meta.title), /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 11 11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    style: {
      opacity: .7
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4l3.5 3.5L9 4"
  }))), meta.subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      opacity: .6,
      fontWeight: 400,
      marginTop: 2
    }
  }, meta.subtitle)), ddOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      marginTop: 4,
      background: '#2a251f',
      borderRadius: 8,
      boxShadow: '0 8px 32px rgba(0,0,0,.4)',
      padding: 4,
      minWidth: 200,
      zIndex: 10
    }
  }, sectionOrder.filter(sid => sectionMeta[sid].slotIds.length).map(sid => /*#__PURE__*/React.createElement("button", {
    key: sid,
    onClick: () => {
      setDd(false);
      const f = sectionMeta[sid].slotIds[0];
      if (f) ctx.setFocus(`${sid}/${f}`);
    },
    style: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      border: 'none',
      cursor: 'pointer',
      background: sid === sectionId ? 'rgba(255,255,255,.1)' : 'transparent',
      color: '#fff',
      padding: '8px 12px',
      borderRadius: 5,
      fontSize: 14,
      fontWeight: sid === sectionId ? 600 : 400,
      fontFamily: 'inherit'
    }
  }, sectionMeta[sid].title)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => ctx.setFocus(null),
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.12)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent',
    style: {
      border: 'none',
      background: 'transparent',
      color: 'rgba(255,255,255,.7)',
      width: 32,
      height: 32,
      borderRadius: 16,
      fontSize: 20,
      cursor: 'pointer',
      lineHeight: 1,
      transition: 'background .12s'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      bottom: 56,
      left: 100,
      right: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: width * scale,
      height: height * scale,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      background: '#fff',
      borderRadius: 2,
      overflow: 'hidden',
      boxShadow: '0 20px 80px rgba(0,0,0,.4)'
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb'
    }
  }, aid))), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 14,
      fontWeight: 500,
      opacity: .85,
      textAlign: 'center'
    }
  }, (sec.labels || {})[aid] ?? artboard.props.label, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .5,
      marginLeft: 10,
      fontVariantNumeric: 'tabular-nums'
    }
  }, idx + 1, " / ", peers.length))), /*#__PURE__*/React.createElement(Arrow, {
    dir: "left",
    onClick: () => go(-1)
  }), /*#__PURE__*/React.createElement(Arrow, {
    dir: "right",
    onClick: () => go(1)
  }), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 8
    }
  }, peers.map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => ctx.setFocus(`${sectionId}/${p}`),
    style: {
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      width: 6,
      height: 6,
      borderRadius: 3,
      background: i === idx ? '#fff' : 'rgba(255,255,255,.3)'
    }
  })))), document.body);
}

// ─────────────────────────────────────────────────────────────
// Post-it — absolute-positioned sticky note
// ─────────────────────────────────────────────────────────────
function DCPostIt({
  children,
  top,
  left,
  right,
  bottom,
  rotate = -2,
  width = 180
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top,
      left,
      right,
      bottom,
      width,
      background: DC.postitBg,
      padding: '14px 16px',
      fontFamily: '"Comic Sans MS", "Marker Felt", "Segoe Print", cursive',
      fontSize: 14,
      lineHeight: 1.4,
      color: DC.postitText,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5
    }
  }, children);
}
Object.assign(window, {
  DesignCanvas,
  DCSection,
  DCArtboard,
  DCPostIt
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/design-canvas.jsx", error: String((e && e.message) || e) }); }

__ds_ns.LmsHeader = __ds_scope.LmsHeader;

__ds_ns.LmsPlayer = __ds_scope.LmsPlayer;

__ds_ns.LmsSidebar = __ds_scope.LmsSidebar;

__ds_ns.MktCatalogue = __ds_scope.MktCatalogue;

__ds_ns.MktEbooks = __ds_scope.MktEbooks;

__ds_ns.MktFooter = __ds_scope.MktFooter;

__ds_ns.MktHeader = __ds_scope.MktHeader;

__ds_ns.MktHero = __ds_scope.MktHero;

__ds_ns.MktQuotes = __ds_scope.MktQuotes;

__ds_ns.MktTools = __ds_scope.MktTools;

})();
