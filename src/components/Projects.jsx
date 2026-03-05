import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './Projects.css'

const GRADIENTS = [
  'linear-gradient(135deg, #1a2a4a 0%, #162238 50%, #0f1720 100%)',
  'linear-gradient(135deg, #2a1a3a 0%, #1e1528 50%, #14101a 100%)',
  'linear-gradient(135deg, #1a3a2e 0%, #152a20 50%, #0f1a14 100%)',
]

export default function Projects() {
  const [ref, visible] = useReveal()
  const featured = resumeData.projects[0]
  const rest = resumeData.projects.slice(1)

  return (
    <section id="projects" ref={ref} className={`section projects reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Work</p>
      <h2 className="section-headline">Selected projects.</h2>

      <div className="projects-bento">
        {featured && (
          (featured.github !== '#' || featured.demo !== '#') ? (
            <a
              href={featured.github !== '#' ? featured.github : featured.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-featured"
              style={{ '--project-bg': GRADIENTS[0] }}
            >
              <div className="project-featured-banner" />
              <div className="project-featured-body">
                <span className="project-featured-label">Featured</span>
                <h3 className="project-featured-title">{featured.title}</h3>
                <p className="project-featured-desc">{featured.description}</p>
                <div className="project-featured-tech">
                  {featured.tech.slice(0, 5).map((t) => (
                    <span key={t} className="project-featured-tag">{t}</span>
                  ))}
                </div>
                <span className="project-featured-cta">View project →</span>
              </div>
            </a>
          ) : (
            <div className="project-featured project-featured--static" style={{ '--project-bg': GRADIENTS[0] }}>
              <div className="project-featured-banner" />
              <div className="project-featured-body">
                <span className="project-featured-label">Featured</span>
                <h3 className="project-featured-title">{featured.title}</h3>
                <p className="project-featured-desc">{featured.description}</p>
                <div className="project-featured-tech">
                  {featured.tech.slice(0, 5).map((t) => (
                    <span key={t} className="project-featured-tag">{t}</span>
                  ))}
                </div>
                <span className="project-featured-cta">Coming soon</span>
              </div>
            </div>
          )
        )}

        <div className="projects-grid">
          {rest.map((project, i) => (
            <article
              key={i}
              className="project-card"
              style={{ '--project-bg': GRADIENTS[(i + 1) % GRADIENTS.length] }}
            >
              <div className="project-card-banner" />
              <div className="project-card-body">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
                <div className="project-card-tech">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="project-card-tag">{t}</span>
                  ))}
                </div>
                <div className="project-card-links">
                  {project.github !== '#' && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                  {project.demo !== '#' && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      Demo
                    </a>
                  )}
                  {(project.github === '#' && project.demo === '#') && (
                    <span className="project-card-soon">Soon</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
