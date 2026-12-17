const overview = [
  { label: "Turmas ativas", value: "08", note: "Neste ano letivo", icon: "▦", tone: "violet" },
  { label: "Estudantes", value: "246", note: "Matriculados", icon: "♧", tone: "blue" },
  { label: "Planejamentos", value: "12", note: "Em andamento", icon: "↗", tone: "orange" },
];

const activities = [
  { title: "Planejamento de Matemática", detail: "7º ano · Prof.ª Mariana Costa", time: "Hoje, 09:30", status: "Em revisão", tone: "review" },
  { title: "Avaliação diagnóstica", detail: "5º ano · Prof. João Pedro", time: "Hoje, 08:15", status: "Concluída", tone: "done" },
  { title: "Reunião pedagógica", detail: "Coordenação · Sala dos professores", time: "Ontem, 16:00", status: "Agendada", tone: "scheduled" },
];

export default function Home() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#inicio" aria-label="Gestão Pedagógica - início">
          <span className="brand-mark" aria-hidden="true">gp</span>
          <span className="brand-name">gestão<span>pedagógica</span></span>
        </a>

        <div className="school-switcher">
          <span className="school-avatar">IP</span>
          <span className="school-copy"><strong>Instituto Aprender</strong><small>Unidade Centro</small></span>
          <span className="chevron" aria-hidden="true">⌄</span>
        </div>

        <p className="nav-label">ESPAÇO DE TRABALHO</p>
        <nav className="main-nav" aria-label="Navegação principal">
          <a className="nav-link active" href="#inicio"><span aria-hidden="true">⌂</span> Visão geral</a>
          <a className="nav-link" href="#turmas"><span aria-hidden="true">▦</span> Turmas <span className="nav-count">08</span></a>
          <a className="nav-link" href="#estudantes"><span aria-hidden="true">♧</span> Estudantes</a>
          <a className="nav-link" href="#planejamentos"><span aria-hidden="true">▤</span> Planejamentos</a>
          <a className="nav-link" href="#calendario"><span aria-hidden="true">▦</span> Calendário</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon" aria-hidden="true">✦</span>
            <strong>Seu espaço está começando</strong>
            <p>Adicione os dados da sua escola para personalizar o painel.</p>
            <a href="#comece">Conhecer o projeto <span aria-hidden="true">→</span></a>
          </div>
          <a className="nav-link settings-link" href="#configuracoes"><span aria-hidden="true">⚙</span> Configurações</a>
          <div className="profile">
            <span className="profile-avatar">AC</span>
            <span className="profile-copy"><strong> Ana Carvalho</strong><small>Coordenação pedagógica</small></span>
            <span className="chevron" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>

      <section className="workspace" id="inicio">
        <header className="topbar">
          <div className="breadcrumb">Instituto Aprender <span>/</span> <strong>Visão geral</strong></div>
          <div className="topbar-actions">
            <span className="year-pill"><span className="status-dot" /> Ano letivo 2025</span>
            <button className="icon-button" type="button" aria-label="Notificações">♧<i /></button>
            <span className="top-avatar">AC</span>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">QUARTA-FEIRA, 12 DE FEVEREIRO DE 2025</p>
              <h1>Bom dia, Ana <span aria-hidden="true">☀</span></h1>
              <p className="welcome-copy">Aqui está o resumo do que acontece na sua escola.</p>
            </div>
            <a className="primary-button" href="#planejamentos"><span aria-hidden="true">＋</span> Novo planejamento</a>
          </section>

          <section className="stats-grid" aria-label="Resumo da escola">
            {overview.map((item) => (
              <article className="stat-card" key={item.label}>
                <div className={`stat-icon ${item.tone}`} aria-hidden="true">{item.icon}</div>
                <div className="stat-label">{item.label}</div>
                <div className="stat-value">{item.value}</div>
                <div className="stat-note">{item.note}</div>
              </article>
            ))}
          </section>

          <section className="main-grid">
            <article className="panel activity-panel" id="planejamentos">
              <div className="panel-heading">
                <div><h2>Atividades recentes</h2><p>Acompanhe as atualizações da equipe</p></div>
                <a className="text-link" href="#atividades">Ver todas <span aria-hidden="true">→</span></a>
              </div>
              <div className="activity-list">
                {activities.map((activity, index) => (
                  <div className="activity-row" key={activity.title}>
                    <span className={`activity-symbol symbol-${index}`} aria-hidden="true">{index === 0 ? "▤" : index === 1 ? "✓" : "⌖"}</span>
                    <div className="activity-copy"><strong>{activity.title}</strong><span>{activity.detail}</span></div>
                    <span className={`status ${activity.tone}`}>{activity.status}</span>
                    <time>{activity.time}</time>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel calendar-panel" id="calendario">
              <div className="panel-heading">
                <div><h2>Próximos eventos</h2><p>O que vem por aí</p></div>
                <a className="calendar-month" href="#calendario">Fev. <span aria-hidden="true">⌄</span></a>
              </div>
              <div className="event-item">
                <div className="event-date"><strong>14</strong><span>FEV</span></div>
                <div className="event-copy"><strong>Conselho de classe</strong><span>08:00 – 10:00 · Sala 02</span></div>
                <span className="event-dot purple" />
              </div>
              <div className="event-item">
                <div className="event-date"><strong>18</strong><span>FEV</span></div>
                <div className="event-copy"><strong>Encontro com as famílias</strong><span>18:30 – 20:00 · Auditório</span></div>
                <span className="event-dot orange" />
              </div>
              <a className="calendar-link" href="#calendario">Abrir calendário <span aria-hidden="true">→</span></a>
            </article>
          </section>

          <section className="start-banner" id="comece">
            <div className="banner-art" aria-hidden="true"><span>✦</span><span>◌</span><span>✧</span></div>
            <div className="banner-copy"><span className="banner-kicker">PRIMEIROS PASSOS</span><h2>Um bom começo faz toda a diferença.</h2><p>Este painel é seu ponto de partida. Em breve, você poderá conectar turmas, estudantes e toda a comunidade escolar.</p></div>
            <a className="banner-button" href="https://vercel.com/new" target="_blank" rel="noreferrer">Começar a personalizar <span aria-hidden="true">→</span></a>
          </section>
          <footer className="footer"><span>© 2025 Instituto Aprender</span><span>Feito para apoiar quem transforma a educação <span className="heart">♥</span></span></footer>
        </div>
      </section>
    </main>
  );
}
