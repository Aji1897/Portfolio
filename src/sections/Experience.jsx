import Reveal from '../components/Reveal.jsx'
import { experiences, education } from '../data/portfolio.js'

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container split">
        <Reveal><p className="section-label">Background</p><h2>Experience.</h2><p className="muted">Web development and practical technical work.</p></Reveal>
        <div className="experience-list">
          {experiences.map(exp => (
            <Reveal as="article" key={exp.company} className="experience-item">
              <p className="experience-date">{exp.period} · {exp.location}</p>
              <h3>{exp.company}</h3>
              <p className="experience-focus">{exp.focus}</p>
              <p className="muted">{exp.description}</p>
            </Reveal>
          ))}
          <Reveal className="experience-item"><p className="experience-date">Education</p><h3>{education.degree}</h3><p className="muted">{education.institution}</p></Reveal>
        </div>
      </div>
    </section>
  )
}
