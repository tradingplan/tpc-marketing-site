// LMS — sidebar: course progress + module/lesson list. Real exported DS component.
export function LmsSidebar({ modules, current, onPick }) {
  const totalLessons = modules.reduce((n,m) => n + m.lessons.length, 0);
  const done = modules.reduce((n,m) => n + m.lessons.filter(l => l.state === "done").length, 0);
  const pct = Math.round(done / totalLessons * 100);
  return (
    <aside className="lms-sidebar">
      <div className="lms-sidebar__head">
        <span className="eyebrow">Curso</span>
        <h2>Mapa do Trade</h2>
        <div className="progress">
          <div className="progress__bar"><span style={{width: pct + "%"}}/></div>
          <div className="progress__meta">
            <span>{pct}% concluído</span>
            <span className="mono">{done}/{totalLessons} aulas</span>
          </div>
        </div>
      </div>

      <div className="lms-modules">
        {modules.map(mod => (
          <section key={mod.id} className="lms-module">
            <header className="lms-module__head">
              <span className="lms-module__name">{mod.name}</span>
              <span className="lms-module__count mono">{mod.lessons.length} aulas</span>
            </header>
            <ul className="lms-lessons">
              {mod.lessons.map(l => (
                <li
                  key={l.id}
                  className={"lms-lesson " + (l.id === current ? "is-current" : "") + " is-" + l.state}
                  onClick={() => onPick(l.id)}
                >
                  <span className={"lms-lesson__pip is-" + l.state}>
                    {l.state === "done" ? <i data-lucide="check" style={{width:11,height:11}}/> :
                     l.state === "playing" ? <i data-lucide="play" style={{width:9,height:9}}/> : null}
                  </span>
                  <span className="lms-lesson__num mono">{l.num}</span>
                  <span className="lms-lesson__title">{l.title}</span>
                  <span className="lms-lesson__time mono">{l.time}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </aside>
  );
}
