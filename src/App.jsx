import './App.css'

const projects = [
  {
    title: 'create.',
    category: 'app',
    description: 'A project manager for teams creating videos.',
  },
  {
    title: 'sleep.',
    category: 'app',
    description: 'A task management app.',
  },
  {
    title: 'am i dreaming?',
    category: 'film',
    description: 'A short film about a guy who gets stuck in his dream.',
  },
]

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <header className="hero">
        <h1 className="logo">nafen corp</h1>
        <p className="tagline">better</p>
      </header>

      {/* Work Section */}
      <section className="work">
        <h2 className="section-title">work</h2>
        <div className="projects">
          {projects.map((project, index) => (
            <article key={index} className="project-card">
              <span className="project-category">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 nafen corp</p>
      </footer>
    </div>
  )
}

export default App
