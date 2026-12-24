import { useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'

const categories = ['All', ...new Set(projects.map(project => project.category))]

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter)
  return (
    <section id="projects" className="section section-work">
      <div className="container">
        <Reveal className="section-heading">
          <div><p className="section-label">Portfolio</p><h2>Selected work.</h2></div>
          <p>Public websites, React projects and full-stack practice. Links are included where a project is publicly accessible.</p>
        </Reveal>
        <div className="filters" aria-label="Filter projects">
          {categories.map(category => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
        </div>
        <div className="project-grid" key={filter}>
          {visible.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  )
}
