import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './Skills.css'

export default function Skills() {
  const [ref, visible] = useReveal()
  return (
    <section id="skills" ref={ref} className={`section skills reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Skills</p>
      <h2 className="section-headline">What I work with.</h2>
      <div className={`skills-tags ${visible ? 'skills-tags-visible' : ''}`}>
        {resumeData.skills.map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
