export default function Experience() {
  const experiences = [
    {
      company: 'ICBC',
      position: 'SSR Frontend Developer',
      period: 'Nov 2022 — Actualidad',
      description: 'Implementé nuevas funcionalidades y refactoricé componentes críticos del banco digital YOY. Integré APIs REST, optimicé el rendimiento de módulos existentes y colaboré en code reviews para mantener la calidad del código. Participé activamente en planificación de sprints y estimaciones técnicas.',
      technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'NgRx']
    },
    {
      company: 'MOBYDIGITAL',
      position: 'Frontend Developer',
      period: 'Abr 2022 — Actualidad',
      description: 'Desarrollé un dashboard interno para Recursos Humanos desde cero, implementando componentes reutilizables y gestión de estado. Mantuve y mejoré el sitio web corporativo de la consultora, optimizando la experiencia de usuario y la accesibilidad.',
      technologies: ['React', 'JavaScript', 'Dashboard', 'Responsive Design']
    }
  ]

  return (
    <section id="experience" className="section animate-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experiencia laboral</h2>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp) => (
            <article key={exp.company} className="experience-item">
              <span className="experience-date">{exp.period}</span>
              <div className="experience-header">
                <h3 className="experience-title">{exp.position}</h3>
                <span className="experience-company">@ {exp.company}</span>
              </div>
              <p className="experience-description">{exp.description}</p>
              <div className="experience-tags">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
