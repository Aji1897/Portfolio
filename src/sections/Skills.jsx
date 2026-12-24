import Reveal from '../components/Reveal.jsx'
import { skillCategories } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container split">
        <Reveal><p className="section-label">Technical skills</p><h2>Tools I work with.</h2></Reveal>
        <div className="skill-list">
          {skillCategories.map(group => (
            <Reveal as="article" key={group.title} className="skill-row">
              <h3>{group.title}</h3>
              <ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
