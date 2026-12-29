function About() {
    return (
        <section id="about" className="about section-container">
            <div className="section-heading">
                <p className="section-eyebrow">CONÓCEME</p>
                <h2>Sobre mí</h2>
            </div>

            <div className="about-grid">
                <div className="about-description">
                    <h3>
                        Ingeniería, tecnología y resolución de problemas.
                    </h3>

                    <p>
                        Soy Ingeniero Civil Estructural en transición hacia
                        el desarrollo de software, con especialización en
                        Backend Development. Me interesa diseñar y construir
                        aplicaciones robustas, mantenibles y escalables.
                    </p>

                    <p>
                        Mi experiencia profesional en ingeniería me permitió
                        desarrollar habilidades de análisis, pensamiento
                        lógico y resolución de problemas. También desarrollé
                        herramientas de automatización con Python y Excel
                        para optimizar procesos y reducir tiempos de trabajo.
                    </p>

                    <p>
                        Actualmente trabajo con Java, Spring Boot,
                        PostgreSQL y tecnologías del ecosistema Backend.
                        He desarrollado proyectos personales y participado
                        en iniciativas Open Source, incluyendo contribuciones
                        aceptadas en proyectos como webforJ y Spring Petclinic
                        Microservices.
                    </p>

                    <div className="about-contact-info">
                        <div className="about-contact-item">
                            <span
                                className="about-contact-icon"
                                aria-hidden="true"
                            >
                                📍
                            </span>
                            <div>
                                <span className="about-contact-label">
                                    Ubicación
                                </span>
                                <p>Talca, Chile</p>
                            </div>
                        </div>

                        <div className="about-contact-item">
                            <span
                                className="about-contact-icon"
                                aria-hidden="true"
                            >
                                ✉️
                            </span>
                            <div>
                                <span className="about-contact-label">
                                    Correo electrónico
                                </span>
                                <a href="mailto:diego.rojas.faundez@gmail.com">
                                    diego.rojas.faundez@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                    <a
                        href="https://github.com/diegorojasfaundez139"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-link"
                    >
                        Conoce mis contribuciones en GitHub →
                    </a>
                </div>

                <div className="about-highlights">
                    <article className="highlight-card">
                        <span className="highlight-number">01</span>
                        <div>
                            <h4>Formación profesional</h4>
                            <p>Ingeniería Civil Estructural</p>
                        </div>
                    </article>

                    <article className="highlight-card">
                        <span className="highlight-number">02</span>
                        <div>
                            <h4>Backend Development</h4>
                            <p>Java · Spring Boot · PostgreSQL</p>
                        </div>
                    </article>

                    <article className="highlight-card">
                        <span className="highlight-number">03</span>
                        <div>
                            <h4>Automatización</h4>
                            <p>Python · Excel · Optimización de procesos</p>
                        </div>
                    </article>

                    <article className="highlight-card">
                        <span className="highlight-number">04</span>
                        <div>
                            <h4>Open Source</h4>
                            <p>Contribuciones aceptadas en proyectos reales</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default About