import { resumeData } from '../data/resumeData'
import { formatPhone } from '../utils/formatPhone'
import './HeroContactStrip.css'

const IconPhone = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)
const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)
const IconLocation = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)
const IconLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)
const IconGitHub = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

export default function HeroContactStrip() {
  const { phone, email, location, github, leetcode, linkedin } = resumeData.contact
  const displayPhone = formatPhone(phone)

  const items = [
    ...(phone ? [{ label: 'Phone', value: displayPhone, href: `tel:${phone}`, icon: IconPhone }] : []),
    { label: 'Email', value: email, href: `mailto:${email}`, icon: IconMail },
    { label: 'Location', value: location, href: null, icon: IconLocation },
    ...(github && github !== '#' ? [{ label: 'GitHub', value: 'Profile', href: github, icon: IconGitHub }] : []),
    ...(leetcode && leetcode !== '#' ? [{ label: 'LeetCode', value: 'Profile', href: leetcode, icon: IconLink }] : []),
    ...(linkedin && linkedin !== '#' ? [{ label: 'LinkedIn', value: 'Profile', href: linkedin, icon: IconLink }] : []),
  ]

  return (
    <div className="hero-contact-strip" role="list">
      {items.map((item, index) => {
        const Icon = item.icon
        const isProfile = item.value === 'Profile'
        return (
          <div
            key={item.label}
            className="hero-contact-item"
            role="listitem"
            style={{ animationDelay: `${0.5 + index * 0.06}s` }}
          >
            {item.href ? (
              <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="hero-contact-link">
                <span className="hero-contact-icon-wrap">
                  <span className="hero-contact-icon" aria-hidden>{Icon ? <Icon /> : null}</span>
                </span>
                <span className="hero-contact-label">{item.label}</span>
                <span className={`hero-contact-value ${isProfile ? 'hero-contact-value-profile' : ''}`}>
                  {item.value}
                  {isProfile && <span className="hero-contact-arrow" aria-hidden>→</span>}
                </span>
              </a>
            ) : (
              <div className="hero-contact-static">
                <span className="hero-contact-icon-wrap">
                  <span className="hero-contact-icon" aria-hidden>{Icon ? <Icon /> : null}</span>
                </span>
                <span className="hero-contact-label">{item.label}</span>
                <span className="hero-contact-value">{item.value}</span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
