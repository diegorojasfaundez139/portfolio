
type Theme = 'light' | 'dark'

interface NavbarProps {
    theme: Theme
    onToggleTheme: () => void
}

function Navbar({ theme, onToggleTheme }: NavbarProps) {
    const links = [
        { label: 'Sobre mí', href: '#about' },
        { label: 'Tecnologías', href: '#skills' },
        { label: 'Experiencia', href: '#experience' },
        { label: 'Proyectos', href: '#projects' },
        { label: 'Contacto', href: '#contact' },
    ]

    return (
        <header className="navbar">
            <a href="#home" className="navbar-logo">
                Diego Rojas<span>.</span>
            </a>

            <nav className="navbar-links" aria-label="Navegación principal">
                {links.map((link) => (
                    <a key={link.href} href={link.href}>
                        {link.label}
                    </a>
                ))}
            </nav>

            <div className="navbar-actions">
                <a
                    href="/DiegoRojas_CV_DesarrolladorDeSoftwareBackend.pdf"
                    download="DiegoRojas_CV_DesarrolladorDeSoftwareBackend.pdf"
                    className="navbar-cv-button"
                >
                    <span aria-hidden="true">↓</span>
                    Descargar CV
                </a>

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={onToggleTheme}
                    aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
                    title="Cambiar tema"
                >
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>
            </div>
        </header>
    )
}

export default Navbar
