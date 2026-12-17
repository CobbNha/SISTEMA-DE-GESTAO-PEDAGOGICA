const indicators = [
  { label: "Estudantes activos", icon: "♧", color: "blue" },
  { label: "Cursos activos", icon: "▤", color: "green" },
  { label: "Docentes activos", icon: "♙", color: "gold" },
  { label: "Pendências", icon: "◷", color: "red" },
];

const modules = [
  {
    number: "01",
    title: "Cadastros",
    description: "Cursos, ciclos, disciplinas, turmas, estudantes e docentes.",
    icon: "▦",
    phase: "Fundação",
  },
  {
    number: "02",
    title: "Gestão académica",
    description: "Matrículas, avaliações, notas, assiduidade e histórico.",
    icon: "▤",
    phase: "Fase 2",
  },
  {
    number: "03",
    title: "Gestão financeira",
    description: "Propinas, pagamentos, dívidas, acordos e recibos.",
    icon: "◉",
    phase: "Fase 3",
  },
  {
    number: "04",
    title: "Coordenação pedagógica",
    description: "Acompanhamento docente, projectos, eventos e graduação.",
    icon: "⌖",
    phase: "Fase 4",
  },
];

export default function Dashboard() {
  return (
    <div className="page-content" id="inicio">
      <section className="welcome">
        <div>
          <p className="eyebrow">SISTEMA DE GESTÃO PEDAGÓGICA · ISPOTEC</p>
          <h1>Bem-vindo à Administração</h1>
          <p className="welcome-copy">
            Acompanhe a actividade institucional num único espaço integrado.
          </p>
        </div>
        <a className="primary-button" href="#modulos">
          <span aria-hidden="true">＋</span> Explorar módulos
        </a>
      </section>

      <section className="indicator-grid" aria-label="Indicadores institucionais">
        {indicators.map((indicator) => (
          <article className="indicator-card" key={indicator.label}>
            <span className={`indicator-icon ${indicator.color}`} aria-hidden="true">
              {indicator.icon}
            </span>
            <span className="indicator-label">{indicator.label}</span>
            <strong className="indicator-value">--</strong>
            <span className="indicator-note">Aguardando registos</span>
          </article>
        ))}
      </section>

      <section className="section-heading" id="modulos">
        <div>
          <p className="eyebrow">PLATAFORMA INTEGRADA</p>
          <h2>Áreas de gestão</h2>
        </div>
        <span className="section-caption">Desenvolvimento faseado</span>
      </section>

      <section className="module-grid" aria-label="Módulos do sistema">
        {modules.map((module) => (
          <article className="module-card" key={module.number}>
            <div className="module-top">
              <span className="module-icon" aria-hidden="true">{module.icon}</span>
              <span className="module-number">{module.number}</span>
            </div>
            <h3>{module.title}</h3>
            <p>{module.description}</p>
            <div className="module-footer">
              <span>{module.phase}</span>
              <span className="module-arrow" aria-hidden="true">↗</span>
            </div>
          </article>
        ))}
      </section>

      <section className="foundation-banner" id="documentacao">
        <div className="foundation-symbol" aria-hidden="true">✦</div>
        <div className="foundation-copy">
          <span className="foundation-label">PRIMEIRA ENTREGA · FUNDAÇÃO</span>
          <h2>Uma plataforma. Uma visão partilhada.</h2>
          <p>
            A base técnica está organizada para crescer por módulos, mantendo
            utilizadores, dados e regras institucionais integrados.
          </p>
        </div>
        <a href="https://github.com/CobbNha/SISTEMA-DE-GESTAO-PEDAGOGICA" target="_blank" rel="noreferrer">
          Ver repositório <span aria-hidden="true">→</span>
        </a>
      </section>

      <footer className="page-footer">
        <span>ISPOTEC · Sistema de Gestão Pedagógica</span>
        <span>Protótipo inicial · Sem dados reais</span>
      </footer>
    </div>
  );
}
