import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './Education.css'

export default function Education() {
  const [ref, visible] = useReveal()
  return (
    <section id="education" ref={ref} className={`section education reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Education</p>
      <h2 className="section-headline">Background.</h2>
      <div className="education-list">
        {resumeData.education.map((item, i) => (
          <article key={i} className="education-item">
            <div className="education-header">
              <h3 className="education-degree">{item.degree}</h3>
              <span className="education-period">{item.period}</span>
            </div>
            <a
              href={item.institutionUrl}
              className="education-institution"
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.institution}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
