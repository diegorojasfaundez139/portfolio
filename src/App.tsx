
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

type Theme = 'light' | 'dark'

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')

    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) =>
        currentTheme === 'light' ? 'dark' : 'light',
    )
  }

  return (
      <>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <section id="home" className="hero">
            <div className="hero-content">
              <p className="hero-greeting">Hola, soy</p>

              <h1>Diego Rojas</h1>

              <h2>Backend Developer</h2>

              <p className="hero-description">
                Ingeniero Civil Estructural en transición al desarrollo
                de software. Me especializo en construir aplicaciones
                Backend utilizando Java, Spring Boot y PostgreSQL.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="button-primary">
                  Ver proyectos
                </a>

                <a
                    href="https://github.com/diegorojasfaundez139"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary"
                >
                  GitHub
                </a>
                <a
                    href="https://www.linkedin.com/in/diegorojasf/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="hero-image-container">
              <img
                  src="/favicon.jpg"
                  alt="Fotografía de Diego Rojas"
                  className="hero-image"
              />
            </div>
          </section>

          <About />

          <Skills />

          <Experience />

          <Projects />

          <Contact />
        </main>

        <Footer />
      </>
  )
}

export default App
