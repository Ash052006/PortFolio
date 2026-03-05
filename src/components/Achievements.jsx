import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './Achievements.css'

export default function Achievements() {
  const [ref, visible] = useReveal()
  return (
    <section id="achievements" ref={ref} className={`section achievements reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Achievements</p>
      <h2 className="section-headline">Highlights.</h2>
      <ul className="achievements-list">
        {resumeData.achievements.map((item, i) => (
          <li key={i} className="achievement-item">
            <span className="achievement-diamond" aria-hidden>
              ◆
            </span>
            <div>
              <strong>{item.title}:</strong> {item.description}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
