import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './Languages.css'

export default function Languages() {
  const [ref, visible] = useReveal()
  return (
    <section id="languages" ref={ref} className={`section languages reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Languages</p>
      <h2 className="section-headline">Spoken.</h2>
      <div className="languages-list">
        {resumeData.languages.map((lang, i) => (
          <div key={i} className="language-row">
            <div className="language-info">
              <span className="language-name">{lang.name}</span>
              <span className="language-level">{lang.level}</span>
            </div>
            <div className="language-dots" aria-label={`${lang.score} out of 5`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`language-dot ${n <= lang.score ? 'filled' : ''}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
