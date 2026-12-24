import { profile } from '../data/portfolio.js'
import portrait from '../assets/images/ajith-portrait.png'

export default function Hero() {
  return (
    <section id="home" className="hero container">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" /> {profile.availability}</p>
        <p className="hero-name">{profile.name}</p>
        <h1>Frontend &amp;<br />React <span>Developer.</span></h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">View my work <span aria-hidden="true">↓</span></a>
          <a className="button secondary" href={profile.resume} target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-social"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={'mailto:' + profile.email}>Email ↗</a></div>
      </div>
      <figure className="hero-photo">
        <img src={portrait} alt={profile.name} fetchPriority="high" />
        <figcaption><span>{profile.name}</span><span>{profile.location}</span></figcaption>
      </figure>
      <div className="hero-stack">
        <span>React.js</span><span>JavaScript</span><span>Responsive UI</span><span>REST API integration</span>
      </div>
    </section>
  )
}
