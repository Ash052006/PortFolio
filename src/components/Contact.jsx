import { useReveal } from '../hooks/useReveal'
import { resumeData } from '../data/resumeData'
import { formatPhone } from '../utils/formatPhone'
import './Contact.css'

const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
)
const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
)
const IconLocation = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
)
const IconLink = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
)
const IconGitHub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
)

export default function Contact() {
  const { email, phone, location, github, linkedin, leetcode } = resumeData.contact
  const [ref, visible] = useReveal()
  const displayPhone = formatPhone(phone)

  return (
    <section id="contact" ref={ref} className={`section contact reveal-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-title">Contact</p>
      <h2 className="section-headline">Get in touch.</h2>
      <p className="contact-intro">Looking to connect? Reach out for collaborations, opportunities, or a quick hello.</p>
      <div className="contact-grid">
        <a href={`mailto:${email}`} className="contact-item">
          <span className="contact-item-icon"><IconMail /></span>
          <span className="contact-label">Email</span>
          <span className="contact-value">{email}</span>
        </a>
        {phone && (
          <a href={`tel:${phone}`} className="contact-item">
            <span className="contact-item-icon"><IconPhone /></span>
            <span className="contact-label">Phone</span>
            <span className="contact-value">{displayPhone}</span>
          </a>
        )}
        <div className="contact-item contact-item-static">
          <span className="contact-item-icon"><IconLocation /></span>
          <span className="contact-label">Location</span>
          <span className="contact-value">{location}</span>
        </div>
        {github && github !== '#' && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="contact-item">
            <span className="contact-item-icon"><IconGitHub /></span>
            <span className="contact-label">GitHub</span>
            <span className="contact-value">View profile</span>
          </a>
        )}
        {linkedin && linkedin !== '#' && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="contact-item">
            <span className="contact-item-icon"><IconLink /></span>
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">View profile</span>
          </a>
        )}
        {leetcode && leetcode !== '#' && (
          <a href={leetcode} target="_blank" rel="noopener noreferrer" className="contact-item">
            <span className="contact-item-icon"><IconLink /></span>
            <span className="contact-label">LeetCode</span>
            <span className="contact-value">View profile</span>
          </a>
        )}
      </div>
      <p className="contact-cta">
        Interested in working together? Reach out at{' '}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </section>
  )
}
