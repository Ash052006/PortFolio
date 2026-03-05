import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import './About.css'

export default function About() {
  const [ref, visible] = useReveal()
  return (
    <section id="about" ref={ref} className={`section about reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">About</p>
      <h2 className="section-headline">Building impact through code.</h2>
      <p className="about-summary">{resumeData.summary}</p>
    </section>
  )
}
