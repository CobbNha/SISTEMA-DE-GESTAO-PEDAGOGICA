const navigation = [
  { icon: "⌂", label: "Painel institucional", active: true },
  { icon: "▦", label: "Cadastros" },
  { icon: "▤", label: "Gestão académica" },
  { icon: "◉", label: "Gestão financeira" },
  { icon: "♧", label: "Docentes" },
  { icon: "⌖", label: "Projectos e eventos" },
  { icon: "▧", label: "Relatórios" },
];

export default function InstitutionLayout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#inicio" aria-label="ISPOTEC, início">
          <span className="brand-mark">I</span>
          <span className="brand-name">
            ISPOTEC
            <small>GESTÃO PEDAGÓGICA</small>
          </span>
        </a>

        <div className="institution">
          <span className="institution-mark">IP</span>
          <span>
            <strong>ISPOTEC</strong>
            <small>Plataforma institucional</small>
          </span>
          <span className="institution-chevron" aria-hidden="true">⌄</span>
        </div>

        <p className="nav-heading">MENU PRINCIPAL</p>
        <nav className="navigation" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a
              className={`nav-item${item.active ? " active" : ""}`}
              href={item.active ? "#inicio" : "#modulos"}
              key={item.label}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
              {!item.active && <span className="nav-soon">brevemente</span>}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-icon" aria-hidden="true">✦</span>
            <strong>Projecto em fundação</strong>
            <p>Os módulos serão activados gradualmente, com uma única base institucional.</p>
          </div>
          <a className="nav-item settings-item" href="#documentacao">
            <span className="nav-icon" aria-hidden="true">⚙</span>
            <span>Documentação</span>
          </a>
          <div className="account">
            <span className="account-avatar">AD</span>
            <span className="account-copy">
              <strong>Administrador</strong>
              <small>Ambiente de desenvolvimento</small>
            </span>
            <span className="account-menu" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div className="breadcrumbs">
            ISPOTEC <span>/</span> <strong>Painel institucional</strong>
          </div>
          <div className="topbar-right">
            <span className="environment-tag"><i /> Ambiente de desenvolvimento</span>
            <button type="button" className="notification-button" aria-label="Notificações">
              ♧<span />
            </button>
            <span className="top-avatar">AD</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
