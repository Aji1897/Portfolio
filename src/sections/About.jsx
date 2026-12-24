import Reveal from '../components/Reveal.jsx'
import { profile } from '../data/portfolio.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container split">
        <Reveal><p className="section-label">About</p><h2>A frontend-first developer.</h2></Reveal>
        <Reveal className="about-copy">
          <p>{profile.about}</p>
          <p>I’m interested in React and frontend roles where I can contribute to real user-facing products while continuing to grow as a full-stack developer.</p>
          <a className="text-link" href="#contact">Get in touch ↗</a>
        </Reveal>
      </div>
    </section>
  )
}
