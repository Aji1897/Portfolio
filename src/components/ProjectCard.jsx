export default function ProjectCard({ project }) {
  const { title, type, category, description, tech, liveUrl, sourceUrl, image } = project
  return (
    <article className="project-card">
      {image && <img className="project-image" src={image} alt={title + ' project screenshot'} loading="lazy" />}
      <div className="project-body">
        <p className="project-type">{type}</p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <ul className="tech-list" aria-label={title + ' technologies'}>
          {tech.map(item => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-links">
          {liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer">Live website <span aria-hidden="true">↗</span></a>}
          {sourceUrl && <a href={sourceUrl} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>}
          {!liveUrl && !sourceUrl && <span className="unpublished">{category === 'Practice' ? 'Public link not available' : 'Project link not available'}</span>}
        </div>
      </div>
    </article>
  )
}
