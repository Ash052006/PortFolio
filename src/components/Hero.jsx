import { resumeData } from '../data/resumeData'
import HeroContactStrip from './HeroContactStrip'
import './Hero.css'

export default function Hero() {
  const { name, title } = resumeData.contact

  return (
    <section id="hero" className="hero">
      <div className="hero-inner container">
        <p className="hero-eyebrow">I am</p>
        <h1 className="hero-name">{name}</h1>
        <p className="hero-title">{title} — building reliable, user-focused applications.</p>
        <HeroContactStrip />
        <div className="hero-cta">
          <a href="/resume.pdf" className="hero-btn" download>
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
