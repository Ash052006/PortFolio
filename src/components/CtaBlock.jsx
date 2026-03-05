import './CtaBlock.css'

export default function CtaBlock() {
  const scrollToContact = (e) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="cta-block">
      <div className="cta-block-inner container">
        <p className="cta-block-label">Let&apos;s work together</p>
        <h2 className="cta-block-headline">Get in touch.</h2>
        <p className="cta-block-desc">
          Looking to connect? Share a few details and I&apos;ll get back to you.
        </p>
        <a href="#contact" className="cta-block-btn" onClick={scrollToContact}>
          Contact me
        </a>
      </div>
    </section>
  )
}
