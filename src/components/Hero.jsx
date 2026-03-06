import { resumeData } from '../data/resumeData'
import HeroContactStrip from './HeroContactStrip'
import './Hero.css'

export default function Hero() {
  const { name, title, resumePdf } = resumeData.contact
  const isExternalResume = resumePdf?.startsWith('http')

  return (
    <section id="hero" className="hero">
      <div className="hero-inner container">
        <p className="hero-eyebrow">I am</p>
        <h1 className="hero-name">{name}</h1>
        <p className="hero-title">{title} — building reliable, user-focused applications.</p>
        <HeroContactStrip />
        <div className="hero-cta">
          <a
            href={resumePdf || '#'}
            className="hero-btn"
            download={!isExternalResume ? 'Resume_Aishwary_Saxena.pdf' : undefined}
            target={isExternalResume ? '_blank' : undefined}
            rel={isExternalResume ? 'noopener noreferrer' : undefined}
          >
            Download Resume
          </a>
          <a href="#contact" className="hero-btn hero-btn-outline">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
