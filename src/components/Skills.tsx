interface SkillCategory {
    title: string
    description: string
    skills: string[]
}

const categories: SkillCategory[] = [
    {
        title: 'Lenguajes',
        description: 'Lenguajes de programación',
        skills: ['Java', 'Python'],
    },
    {
        title: 'Backend Development',
        description: 'Frameworks y desarrollo de APIs',
        skills: [
            'Spring Boot',
            'Spring Framework',
            'Spring Data JPA',
            'Hibernate',
            'REST APIs',
        ],
    },
    {
        title: 'Bases de datos',
        description: 'Persistencia y gestión de datos',
        skills: ['PostgreSQL', 'SQL'],
    },
    {
        title: 'Testing',
        description: 'Pruebas unitarias y de integración',
        skills: [
            'JUnit',
            'Mockito',
            'MockMvc',
            'Testcontainers',
        ],
    },
    {
        title: 'DevOps y herramientas',
        description: 'Control de versiones y contenedores',
        skills: [
            'Git',
            'GitHub',
            'Docker',
            'Docker Compose',
            'GitHub Actions',
        ],
    },
]

function Skills() {
    return (
        <section id="skills" className="skills section-container">
            <div className="section-heading">
                <p className="section-eyebrow">MY TOOLKIT</p>
                <h2>Habilidades técnicas</h2>
                <p className="skills-intro">
                    Tecnologías y herramientas que utilizo para desarrollar,
                    probar y mantener aplicaciones de software.
                </p>
            </div>

            <div className="skills-grid">
                {categories.map((category, index) => (
                    <article className="skill-card" key={category.title}>
                        <span className="skill-number">
                            {String(index + 1).padStart(2, '0')}
                        </span>

                        <h3>{category.title}</h3>

                        <p className="skill-description">
                            {category.description}
                        </p>

                        <div className="skill-tags">
                            {category.skills.map((skill) => (
                                <span className="skill-tag" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Skills