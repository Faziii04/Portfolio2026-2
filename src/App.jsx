import { useEffect, useState } from 'react'
import { PROFILE, PROJECTS, SKILL_GROUPS } from './data/portfolio'
import { ProjectPreview } from './components/ProjectPreviews'
import {
  ArrowUpRightIcon,
  CloseIcon,
  GithubIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons'

const NAV_ITEMS = [
  { id: 'projects', label: 'Proyectos' },
  { id: 'stack', label: 'Stack Técnico' },
  { id: 'background', label: 'Formación' },
  { id: 'contact', label: 'Contacto' },
]

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const [activeGroup, setActiveGroup] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      return
    }
  }, [theme])

  const visibleSkillGroups =
    activeGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeGroup)

  return (
    <div className="app-shell">
      <div className="grid-backdrop" aria-hidden="true" />

      <header className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">F</span>
            <span>{PROFILE.handle}</span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Perfil de GitHub"
              title="github.com/Faziii04"
            >
              <GithubIcon />
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Cambiar a tema ${theme === 'dark' ? 'claro' : 'oscuro'}`}
              title="Cambiar tema"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Abrir o cerrar menú de navegación"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.role} · {PROFILE.universityShort}</span>
          </div>

          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                Hola, soy {PROFILE.preferredName} — construyendo{' '}
                <span className="hero-title-serif">sistemas ligeros</span> desde hardware IoT hasta backends web.
              </h1>
              <p className="hero-lead">
                {PROFILE.fullName} ({PROFILE.handle}). Estudiante de {PROFILE.degree} en la{' '}
                {PROFILE.university}. {PROFILE.statusNote}
              </p>

              <div className="hero-cta-row">
                <a href="#projects" className="btn btn-primary">
                  Ver proyectos destacados
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <GithubIcon />
                  github.com/{PROFILE.handle}
                </a>
              </div>

              <div className="philosophy-bar">
                <span className="philosophy-label">FILOSOFÍA</span>
                <span>{PROFILE.philosophy}</span>
              </div>
            </div>

            <aside className="spec-card" aria-label="Resumen del perfil">
              <div className="spec-card-header">
                <span>PERFIL.SPEC</span>
                <span>@{PROFILE.handle}</span>
              </div>
              <div className="spec-rows">
                <div className="spec-row">
                  <span className="spec-key">Nombre</span>
                  <span className="spec-val">
                    {PROFILE.fullName}
                    <span className="spec-sub">Conocido como {PROFILE.preferredName}</span>
                  </span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Ubicación</span>
                  <span className="spec-val">
                    {PROFILE.location}
                    <span className="spec-sub">{PROFILE.origin}</span>
                  </span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Académico</span>
                  <span className="spec-val">
                    UNIVALLE (4.º semestre)
                    <span className="spec-sub">{PROFILE.degree}</span>
                  </span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Enfoque</span>
                  <span className="spec-val">
                    APIs · Streaming en tiempo real · IoT · Unity 2D
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">01 / Proyectos Destacados</span>
              <h2 className="section-title">Ingeniería Aplicada</h2>
            </div>
            <p className="section-note">
              Sistemas independientes y académicos que abarcan arquitectura de videojuegos en Unity 6, backends de streaming en ASP.NET Core y telemetría con microcontroladores. Cada tarjeta incluye una vista técnica interactiva.
            </p>
          </div>

          <div className="projects-list">
            {PROJECTS.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <div className="project-meta-top">
                    <span className="project-index">{project.index}</span>
                    <span className="pill">{project.domain}</span>
                    <span className="pill">{project.platform}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-summary">{project.summary}</p>

                  <ul className="project-bullets">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <div className="highlights-grid">
                    {project.highlights.map((item) => (
                      <div key={item.label} className="highlight-box">
                        <span className="highlight-label">{item.label}</span>
                        <span className="highlight-value">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="tag-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ProjectPreview type={project.previewType} />
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">02 / Habilidades Técnicas y Stack</span>
              <h2 className="section-title">Herramientas por Dominio</h2>
            </div>
            <p className="section-note">
              Experiencia práctica desde React, C# WPF y ASP.NET Core hasta bases de datos relacionales, servidores Linux/Windows y microcontroladores embebidos.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filtrar habilidades por dominio">
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              className={`filter-pill ${activeGroup === 'all' ? 'active' : ''}`}
              onClick={() => setActiveGroup('all')}
            >
              Todos los dominios
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.id}
                className={`filter-pill ${activeGroup === group.id ? 'active' : ''}`}
                onClick={() => setActiveGroup(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {visibleSkillGroups.map((group) => (
              <div key={group.id} className="skill-card">
                <div>
                  <h3 className="skill-card-title">{group.label}</h3>
                  <p className="skill-card-summary">{group.summary}</p>
                </div>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="background" className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">03 / Formación e Idiomas</span>
              <h2 className="section-title">Certificaciones, Redes y Contexto</h2>
            </div>
            <p className="section-note">
              Fortaleciendo fundamentos de infraestructura y redes junto con comunicación multicultural.
            </p>
          </div>

          <div className="about-grid">
            <div className="info-panel">
              <h3 className="info-panel-title">Certificaciones y Capacitación</h3>
              <div className="cert-list">
                {PROFILE.certifications.map((cert) => (
                  <div key={cert.title} className="cert-item">
                    <div className="cert-head">
                      <span className="cert-title">{cert.title}</span>
                      <span className="cert-status">{cert.status}</span>
                    </div>
                    <p className="cert-detail">{cert.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-panel">
              <h3 className="info-panel-title">Idiomas y Trayectoria</h3>
              <div className="lang-grid">
                {PROFILE.languages.map((lang) => (
                  <div key={lang.name} className="lang-card">
                    <span className="lang-code">{lang.code}</span>
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
              <div className="academic-callout">
                <strong>Transparencia académica:</strong> Actualmente curso el 4.º semestre en{' '}
                {PROFILE.university}. Aún no cuento con experiencia laboral corporativa formal — mi enfoque está puesto en consolidar arquitectura de software real mediante proyectos independientes y universitarios.
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="footer">
          <div className="footer-card">
            <div>
              <h2 className="footer-title">Seguí mi trabajo en GitHub</h2>
              <p className="footer-sub">
                {PROFILE.fullName} · {PROFILE.location} · Abierto a colaboraciones académicas, pasantías y conversaciones sobre ingeniería de sistemas.
              </p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <GithubIcon />
              Visitar github.com/{PROFILE.handle}
              <ArrowUpRightIcon />
            </a>
          </div>

          <div className="footer-bottom">
            <span>{PROFILE.preferredName} ({PROFILE.handle}) · {PROFILE.universityShort}</span>
            <span>Sin dependencias externas adicionales · Construido con React + Vite</span>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
