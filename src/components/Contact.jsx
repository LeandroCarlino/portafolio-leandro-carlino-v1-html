export default function Contact() {
  return (
    <section id="contact" className="section animate-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contacto</h2>
          <p className="section-subtitle">¿Buscás un Frontend Developer para tu equipo?</p>
        </div>

        <div className="contact-content">
          <p className="contact-text">
            Estoy abierto a nuevas oportunidades. Si necesitás a alguien con experiencia 
            en Angular/React que pueda integrarse rápido y aportar desde el día uno, hablemos.
          </p>

          <div className="contact-links">
            <a href="mailto:leandro.ca.98@gmail.com" className="contact-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span className="contact-link-text">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-value">leandro.ca.98@gmail.com</span>
              </span>
            </a>

            <a href="https://www.linkedin.com/in/leandro-carlino/?utm_source=portfolio&utm_medium=website&utm_campaign=contact" target="_blank" rel="noreferrer" className="contact-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              <span className="contact-link-text">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">linkedin.com/in/leandro-carlino</span>
              </span>
            </a>

            <a href="https://github.com/LeandroCarlino?utm_source=portfolio&utm_medium=website&utm_campaign=contact" target="_blank" rel="noreferrer" className="contact-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
              <span className="contact-link-text">
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-value">github.com/LeandroCarlino</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
