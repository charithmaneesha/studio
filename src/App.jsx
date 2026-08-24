import { useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Aurora Banking App',
    tag: 'Product Design',
    blurb: 'A redesigned mobile banking experience focused on clarity and trust.',
  },
  {
    title: 'Northwind Rebrand',
    tag: 'Branding',
    blurb: 'Full visual identity refresh for a logistics company of 40 years.',
  },
  {
    title: 'Solstice Marketing Site',
    tag: 'Web Design',
    blurb: 'A fast, accessible marketing site built for a climate-tech startup.',
  },
]

const services = [
  { name: 'Brand Identity', desc: 'Logos, color systems, and voice that stick.' },
  { name: 'Web Design', desc: 'Sites that load fast and convert visitors.' },
  { name: 'Product Design', desc: 'UX research, wireframes, and polished UI.' },
]

function App() {
  const [subscribed, setSubscribed] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
    }
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="brand">Aster Studio</div>
        <nav>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h1>Our design brands people remember.</h1>
        <p>
          Aster Studio is a small design team helping startups build brands,
          products, and websites that feel intentional from day one.
        </p>
        <a className="cta" href="#contact">Start a project</a>
      </section>

      <section id="work" className="work">
        <h2>Selected work</h2>
        <div className="grid">
          {projects.map((project) => (
            <article className="card" key={project.title}>
              <span className="tag">{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="services">
        <h2>What we do</h2>
        <div className="grid">
          {services.map((service) => (
            <div className="service" key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Let's work together</h2>
        {subscribed ? (
          <p className="success">Thanks — we'll be in touch at {email}.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit">Get in touch</button>
          </form>
        )}
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} Aster Studio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
