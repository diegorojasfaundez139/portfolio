import { useState } from 'react'

type ProjectCategory = 'Backend' | 'Open Source'
type ProjectFilter = 'Todos' | ProjectCategory

interface Project {
    title: string
    description: string
    technologies: string[]
    categories: ProjectCategory[]
    type: string
    repository: string
    contribution?: string
    status?: 'Merged'
}

const projects: Project[] = [
    {
        title: 'Biblioteca API',
        description:
            'API REST para la gestión de libros, usuarios y préstamos. Incluye operaciones CRUD, búsquedas, validaciones, manejo centralizado de excepciones y pruebas automatizadas.',
        technologies: [
            'Java',
            'Spring Boot',
            'PostgreSQL',
            'Docker',
            'JUnit',
            'Mockito',
            'MockMvc',
            'Testcontainers',
        ],
        categories: ['Backend'],
        type: 'Personal Project',
        repository:
            'https://github.com/diegorojasfaundez139/biblioteca-api',
    },
    {
        title: 'Spring Integration - JSON Module',
        description:
            'Contribución para extraer el soporte JSON de Spring Integration Core hacia un módulo independiente llamado spring-integration-json.',
        technologies: [
            'Java',
            'Spring Integration',
            'Jackson',
            'JsonPath',
            'Gradle',
            'JUnit',
        ],
        categories: ['Backend', 'Open Source'],
        type: 'Open Source Contribution',
        repository:
            'https://github.com/spring-projects/spring-integration',
        contribution:
            'https://github.com/spring-projects/spring-integration/pull/12055',
    },
    {
        title: 'Buho API',
        description:
            'Corrección del registro duplicado de advertencias al procesar filtros inválidos, junto con pruebas para verificar el comportamiento.',
        technologies: [
            'Java',
            'Logging',
            'JUnit',
            'Testing',
        ],
        categories: ['Backend', 'Open Source'],
        type: 'Open Source Contribution',
        repository: 'https://github.com/AngelNavarroR/buho-api',
        contribution:
            'https://github.com/AngelNavarroR/buho-api/pull/13',
    },
    {
        title: 'Spring Petclinic Microservices',
        description:
            'Actualización del healthcheck del Config Server en Docker Compose para utilizar el endpoint /actuator/health de Spring Boot Actuator.',
        technologies: [
            'Java',
            'Spring Boot',
            'Spring Actuator',
            'Docker',
            'Docker Compose',
            'YAML',
        ],
        categories: ['Backend', 'Open Source'],
        type: 'Open Source Contribution',
        repository:
            'https://github.com/spring-petclinic/spring-petclinic-microservices',
        contribution:
            'https://github.com/spring-petclinic/spring-petclinic-microservices/pull/617',
        status: 'Merged',
    },
    {
        title: 'webforJ',
        description:
            'Corrección del comportamiento de TextFieldSpinner.setOptionIndex() cuando se invoca antes de que el componente sea agregado a la interfaz.',
        technologies: [
            'Java',
            'webforJ',
            'Maven',
            'JUnit',
            'Testing',
        ],
        categories: ['Backend', 'Open Source'],
        type: 'Open Source Contribution',
        repository: 'https://github.com/webforj/webforj',
        contribution:
            'https://github.com/webforj/webforj/pull/1879',
        status: 'Merged',
    },
]

const filters: ProjectFilter[] = [
    'Todos',
    'Backend',
    'Open Source',
]

function Projects() {
    const [activeFilter, setActiveFilter] =
        useState<ProjectFilter>('Todos')

    const filteredProjects = projects.filter((project) =>
        activeFilter === 'Todos'
            ? true
            : project.categories.includes(activeFilter),
    )

    return (
        <section id="projects" className="projects section-container">
            <div className="section-heading">
                <p className="section-eyebrow">MY WORK</p>
                <h2>Proyectos destacados</h2>
                <p className="projects-intro">
                    Proyectos personales y contribuciones a iniciativas
                    Open Source en las que he trabajado.
                </p>
            </div>

            <div className="project-filters" aria-label="Filtrar proyectos">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        type="button"
                        className={`project-filter ${
                            activeFilter === filter ? 'active' : ''
                        }`}
                        onClick={() => setActiveFilter(filter)}
                        aria-pressed={activeFilter === filter}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className="projects-grid">
                {filteredProjects.map((project) => (
                    <article className="project-card" key={project.title}>
                        <div className="project-card-header">
                            <span className="project-type">
                                {project.type}
                            </span>

                            {project.status && (
                                <span className="project-status project-status-merged">
                                    {project.status}
                                </span>
                            )}

                            <span className="project-icon" aria-hidden="true">
                                {'</>'}
                            </span>
                        </div>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-technologies">
                            {project.technologies.map((technology) => (
                                <span className="project-tag" key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>

                        <div className="project-links">
                            <a
                                href={project.repository}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub ↗
                            </a>

                            {project.contribution && (
                                <a
                                    href={project.contribution}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Pull Request ↗
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Projects