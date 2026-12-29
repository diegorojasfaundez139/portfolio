
const email = 'diego.rojas.faundez@gmail.com'

function Contact() {
    return (
        <section id="contact" className="contact section-container">
            <div className="contact-content">
                <p className="section-eyebrow">CONTACTO</p>

                <h2>¿Trabajamos juntos?</h2>

                <p className="contact-description">
                    Estoy abierto a nuevas oportunidades como Backend
                    Developer. Me interesa formar parte de un equipo
                    donde pueda aportar mis conocimientos en Java,
                    Spring Boot y desarrollo Backend, mientras sigo
                    creciendo profesionalmente.
                </p>

                <a
                    href={`mailto:${email}?subject=${encodeURIComponent(
                        'Oportunidad laboral - Backend Developer',
                    )}`}
                    className="contact-button"
                >
                    Envíame un correo
                    <span aria-hidden="true"> ↗</span>
                </a>

                <div className="contact-links">
                    <a
                        href="https://github.com/diegorojasfaundez139"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-github"
                    >
                        GitHub ↗
                    </a>

                    <a
                        href="https://www.linkedin.com/in/diegorojasf/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-github"
                    >
                        LinkedIn ↗
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact
