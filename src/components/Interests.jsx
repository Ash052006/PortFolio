import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './Interests.css'

const iconMap = {
  travel: '✈️',
  gaming: '🎮',
  photography: '📷',
}

export default function Interests() {
  const [ref, visible] = useReveal()
  return (
    <section id="interests" ref={ref} className={`section interests reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Interests</p>
      <h2 className="section-headline">Beyond the screen.</h2>
      <div className="interests-grid">
        {resumeData.interests.map((item, i) => (
          <div key={i} className="interest-card">
            <span className="interest-icon" aria-hidden>
              {iconMap[item.icon] || '•'}
            </span>
            <h3 className="interest-title">{item.title}</h3>
            <p className="interest-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
