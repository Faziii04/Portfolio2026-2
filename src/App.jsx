import { useEffect, useState } from 'react'
import { PROFILE, PROJECTS, SKILL_GROUPS } from './data/portfolio'
import fotoMia from './media/fotoMia.jpg'
import heroHorizon from './media/hero-horizon.jpg'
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
  { id: 'stack', label: 'Tecnologías' },
  { id: 'background', label: 'Formación' },
  { id: 'contact', label: 'Contacto' },
]

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-style-theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [activeGroup, setActiveGroup] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio-style-theme', theme)
    } catch {
      return
    }
  }, [theme])

  const visibleSkillGroups =
    activeGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeGroup)

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">SZ</span>
            <span>Santiago Zambrana</span>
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
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
              title="Cambiar tema"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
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

      <section id="top" className="hero-banner">
        <img
          src={heroHorizon}
          alt=""
          className="hero-bg"
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-inner">
          <div>
            <p className="hero-role">
              {PROFILE.role} · {PROFILE.universityShort}
            </p>

            <h1 className="hero-title">{PROFILE.fullName}</h1>
            <p className="hero-lead">{PROFILE.bio}</p>

            <div className="hero-facts">
              <span>
                <strong>Ubicación:</strong> {PROFILE.location} ({PROFILE.origin})
              </span>
              <span>
                <strong>GitHub:</strong> @{PROFILE.handle}
              </span>
            </div>

            <div className="hero-cta-row">
              <a href="#projects" className="btn btn-light">
                Ver proyectos
                <ArrowUpRightIcon />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light"
              >
                <GithubIcon />
                github.com/{PROFILE.handle}
              </a>
            </div>

            <p className="hero-philosophy">
              Enfoque técnico: {PROFILE.philosophy}
            </p>
          </div>

          <aside className="portrait-card">
            <div className="portrait-frame">
              <img
                src={fotoMia}
                alt="Retrato de Daniel Santiago Zambrana Gonzales"
                className="portrait-img"
              />
            </div>
            <div className="portrait-caption">
              <span className="portrait-name">{PROFILE.preferredName} Zambrana</span>
              <span className="portrait-detail">Sucre · UNIVALLE</span>
            </div>
          </aside>
        </div>
      </section>

      <main className="container">
        <section id="projects" className="section">
          <div className="section-header">
            <h2 className="section-title">Proyectos</h2>
            <p className="section-note">
              Trabajos académicos e independientes en videojuegos 2D, backends en tiempo real e integración de hardware IoT.
            </p>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-img"
                  />
                </div>

                <div className="project-content">
                  <p className="project-meta">{project.meta}</p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-summary">{project.summary}</p>

                  <ul className="project-bullets">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="section">
          <div className="section-header">
            <h2 className="section-title">Tecnologías y Herramientas</h2>
            <p className="section-note">
              Stack utilizado entre desarrollo web, aplicaciones de escritorio, APIs, bases de datos, servidores y microcontroladores.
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
              Todas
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
            <h2 className="section-title">Formación e Idiomas</h2>
            <p className="section-note">
              Preparación en redes y arquitectura en la nube, junto con formación académica actual.
            </p>
          </div>

          <div className="about-grid">
            <div className="info-panel">
              <h3 className="info-panel-title">Certificaciones</h3>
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
              <h3 className="info-panel-title">Idiomas y Estado Académico</h3>
              <div className="lang-grid">
                {PROFILE.languages.map((lang) => (
                  <div key={lang.name} className="lang-card">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
              <div className="academic-callout">
                Cursando el 4.º semestre en {PROFILE.university} ({PROFILE.location}). Aún sin experiencia corporativa formal; portafolio centrado en proyectos propios y universitarios.
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="footer">
          <div className="footer-card">
            <div>
              <h2 className="footer-title">Contacto</h2>
              <p className="footer-sub">
                {PROFILE.fullName} · {PROFILE.location}
              </p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark"
            >
              <GithubIcon />
              github.com/{PROFILE.handle}
              <ArrowUpRightIcon />
            </a>
          </div>

          <div className="footer-bottom">
            <span>{PROFILE.preferredName} Zambrana ({PROFILE.handle}) · {PROFILE.universityShort}</span>
            <span>React + Vite</span>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
