export default function About() {
  return (
    <section id="about" className="section animate-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sobre mí</h2>
        </div>

        <div className="about-grid">
          <div className="card">
            <h3>Perfil</h3>
            <p>
              Frontend Developer con +3 años de experiencia profesional. Me especializo en 
              Angular y React, trabajando en proyectos de banca digital y dashboards corporativos. 
              Busco código mantenible, buenas prácticas y aportar valor real al equipo.
            </p>
          </div>

          <div className="card">
            <h3>Formación</h3>
            <ul className="about-list">
              <li>Angular de Cero a Experto — Fernando Herrera</li>
              <li>Responsive Web Design — freeCodeCamp (300hs)</li>
              <li>Desarrollo Web — Google Actívate (80hs)</li>
              <li>Argentina Programa — #SeProgramar</li>
              <li>Inglés — A.T.I.C.A.N.A (108hs)</li>
            </ul>
          </div>
        </div>

        <div className="skills-grid">
          <div className="skill-category">
            <h4>Frontend</h4>
            <div className="skill-tags">
              <span className="skill-tag">Angular</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">React</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">RxJS</span>
              <span className="skill-tag">NgRx</span>
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">Tailwind CSS</span>
            </div>
          </div>
          <div className="skill-category">
            <h4>Herramientas</h4>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">GitLab</span>
              <span className="skill-tag">Jira</span>
              <span className="skill-tag">Bitbucket</span>
              <span className="skill-tag">Vercel</span>
              <span className="skill-tag">Figma</span>
            </div>
          </div>
          <div className="skill-category">
            <h4>Backend</h4>
            <div className="skill-tags">
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">NestJS</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">Firebase</span>
            </div>
          </div>
          <div className="skill-category">
            <h4>Metodologías</h4>
            <div className="skill-tags">
              <span className="skill-tag">SCRUM</span>
              <span className="skill-tag">Kanban</span>
              <span className="skill-tag">Code Review</span>
              <span className="skill-tag">Testing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
