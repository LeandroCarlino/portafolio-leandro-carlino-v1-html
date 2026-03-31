export default function Hero() {
  const calculateYears = () => {
    const start = new Date(2022, 3, 1)
    const now = new Date()
    const years = now.getFullYear() - start.getFullYear()
    const months = now.getMonth() - start.getMonth()
    return months >= 0 ? years : years - 1
  }

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content animate-section">
          <p className="hero-greeting">Hola, soy</p>
          <h1 className="hero-name">Leandro Carlino</h1>
          <p className="hero-role">Frontend Developer</p>
          <span className="hero-badge">
            <span className="hero-badge-dot"></span>
            Disponible para nuevas oportunidades
          </span>
          <p className="hero-description">
            +3 años construyendo interfaces con Angular y React. Experiencia en banca digital 
            y dashboards corporativos. Código limpio, performance y trabajo en equipo.
          </p>
          <div className="hero-actions">
            <a href="mailto:leandro.ca.98@gmail.com" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Contactar
            </a>
            <a href="https://drive.google.com/file/d/1vcPdEto53FVj5nT_gPy4AZuwIBIWEa9A/preview?utm_source=portfolio&utm_medium=website&utm_campaign=cv" target="_blank" rel="noreferrer" className="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
              Ver CV
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">{calculateYears()}+</span>
              <span className="hero-stat-label">Años de experiencia</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">Angular</span>
              <span className="hero-stat-label">Stack principal</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">Remoto</span>
              <span className="hero-stat-label">Modalidad</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
