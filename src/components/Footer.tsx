
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <a href="#home" className="footer-logo">
                    Diego Rojas<span>.</span>
                </a>

                <p>
                    Backend Developer | Java · Spring Boot · Python
                </p>

                <div className="footer-links">
                    <a
                        href="https://github.com/diegorojasfaundez139"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/diegorojasf/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a href="#about">Sobre mí</a>
                    <a href="#projects">Proyectos</a>
                    <a href="#contact">Contacto</a>
                </div>

                <p className="footer-copyright">
                    © {new Date().getFullYear()} Diego Rojas.
                    Todos los derechos reservados.
                </p>
            </div>
        </footer>
    )
}

export default Footer
