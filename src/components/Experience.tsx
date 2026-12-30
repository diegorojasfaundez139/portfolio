interface ExperienceItem {
    role: string
    company: string
    period: string
    description: string
    achievements: string[]
    technologies: string[]
    publication?: string
}

const experiences: ExperienceItem[] = [
    {
        role: 'Ingeniero de Proyectos',
        company: 'TEAM Ltda.',
        period: 'Febrero 2024 – Marzo 2025',
        description:
            'Desarrollo de herramientas de automatización para optimizar procesos de ingeniería estructural mediante Python y Excel.',
        achievements: [
            'Automatización de cálculos de diseño estructural e integración con ETABS, reduciendo aproximadamente un 50% el tiempo dedicado al diseño.',
            'Desarrollo de scripts en Python para extraer y procesar resultados de Ruaumoko, reduciendo aproximadamente un 70% el tiempo de procesamiento.',
            'Optimización de flujos de trabajo mediante herramientas computacionales y procesamiento automatizado de datos.',
        ],
        technologies: ['Python', 'Excel', 'ETABS', 'Ruaumoko'],
    },
    {
        role: 'Investigador Independiente',
        company: 'Investigación en Ingeniería Estructural',
        period: 'Febrero 2024 – Marzo 2025',
        description:
            'Investigación y desarrollo de herramientas computacionales para la calibración de modelos de histéresis de pernos de anclaje en estructuras de hormigón armado.',
        achievements: [
            'Desarrollo de herramientas de calibración con Python y Excel, reduciendo aproximadamente un 80% el tiempo de calibración.',
            'Análisis y procesamiento de resultados de modelos estructurales utilizando herramientas computacionales.',
            'Primer autor de un artículo científico publicado en Bulletin of Earthquake Engineering, sobre la  influencia de la histéresis de corte del anclaje sobre la respuesta sísmica de componentes no estructurales en edificios de hormigón armado.',
        ],
        technologies: ['Python', 'Excel', 'Ruaumoko', 'Investigación'],
        publication: 'https://link.springer.com/article/10.1007/s10518-023-01642-w',
    },
]

function Experience() {
    return (
        <section id="experience" className="experience section-container">
            <div className="section-heading">
                <p className="section-eyebrow">MY JOURNEY</p>
                <h2>Experiencia profesional</h2>
                <p className="experience-intro">
                    Mi trayectoria profesional en ingeniería, investigación
                    y desarrollo de soluciones tecnológicas, con foco en
                    automatización y resolución de problemas.
                </p>
            </div>

            <div className="experience-list">
                {experiences.map((experience) => (
                    <article
                        className="experience-card"
                        key={experience.company}
                    >
                        <div className="experience-header">
                            <div>
                                <h3>{experience.role}</h3>
                                <p className="experience-company">
                                    {experience.company}
                                </p>
                            </div>

                            <span className="experience-period">
                                {experience.period}
                            </span>
                        </div>

                        <p className="experience-description">
                            {experience.description}
                        </p>

                        <ul className="experience-achievements">
                            {experience.achievements.map((achievement) => (
                                <li key={achievement}>
                                    {achievement}

                                    {experience.publication &&
                                        achievement.startsWith('Primer autor') && (
                                            <>
                                                {' '}
                                                <a
                                                    href={experience.publication}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="experience-publication"
                                                    style={{ fontWeight: 'bold' }}
                                                >
                                                    Ver publicación científica ↗
                                                </a>
                                            </>
                                        )}
                                </li>
                            ))}
                        </ul>

                        <div className="experience-technologies">

                            {experience.technologies.map((technology) => (
                                <span
                                    className="experience-tag"
                                    key={technology}
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Experience