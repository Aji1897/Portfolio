import { ExternalLink, FolderGit2, Sparkles } from 'lucide-react'
import { Github } from './SocialIcons.jsx'
import styles from './ProjectCard.module.css'

function ProjectCard({ project }) {
  // Find project code repository and live links
  const gitHubLink = project.links?.find(l => 
    l.label.toLowerCase().includes('source') || 
    l.label.toLowerCase().includes('github') ||
    l.label.toLowerCase().includes('code')
  )
  const demoLink = project.links?.find(l => 
    l.label.toLowerCase().includes('live') || 
    l.label.toLowerCase().includes('demo') ||
    l.label.toLowerCase().includes('website')
  )

  return (
    <div className={styles.card}>
      {/* Simulated Preview graphic */}
      <div className={styles.imageWrapper}>
        <div className={styles.placeholderImage}></div>
        <div className={styles.cardGlowOverlay}></div>
        {project.schedule ? (
          <div className={styles.board} aria-hidden="true">
            {['Marina', 'Grove', 'Coral'].map((room, i) => (
              <div key={room}><strong>{room}</strong><span>{i===1?'Booked':'09:00'}</span><span>{i===0?'Booked':'10:00'}</span></div>
            ))}
          </div>
        ) : project.boardPreview ? (
          <div className={styles.board} aria-hidden="true">
            {['To do', 'In progress', 'Done'].map((label, i) => (
              <div key={label}>
                <strong>{label}</strong>
                <span>{['Wireframes', 'Navigation', 'Brief'][i]}</span>
                <span>{['Copy review', 'Mobile UI', 'Research'][i]}</span>
              </div>
            ))}
          </div>
        ) : <FolderGit2 className={styles.cardIcon} size={40} />}
        {project.badge && (
          <span className="position-absolute top-0 end-0 m-3 px-2 py-1 rounded-2 text-xs font-semibold" style={{
            fontSize: '0.72rem',
            background: 'rgba(0, 242, 254, 0.15)',
            color: '#38bdf8',
            border: '1px solid rgba(0, 242, 254, 0.3)',
            zIndex: 3,
            backdropFilter: 'blur(8px)'
          }}>
            {project.badge}
          </span>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        
        {/* Technology tags */}
        <ul className={styles.techList} aria-label={`${project.title} tech stack`}>
          {project.tech.map((item) => (
            <li key={item} className={styles.techBadge}>{item}</li>
          ))}
        </ul>

        {/* Action Link anchors */}
        <div className={styles.links}>
          {gitHubLink && (
            <a 
              href={gitHubLink.href} 
              target="_blank" 
              rel="noreferrer" 
              className={styles.link}
              aria-label={`View ${project.title} code repository on GitHub`}
            >
              <Github size={16} /> Code Repository
            </a>
          )}
          {demoLink && (
            <a 
              href={demoLink.href} 
              target="_blank" 
              rel="noreferrer" 
              className={styles.link}
              aria-label={`Launch ${project.title} live demo`}
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
