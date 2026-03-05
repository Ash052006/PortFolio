import { useState } from 'react'
import { resumeData } from '../../data/resumeData'
import './Header.css'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'interests', label: 'Interests' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'languages', label: 'Languages' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ activeSection = 'hero' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="header">
      <div className="header-inner container">
        <a href="#" className="header-logo" onClick={(e) => handleNavClick(e, 'hero')}>
          {resumeData.contact.name}
        </a>
        <button
          type="button"
          className="header-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="header-toggle-bar" />
          <span className="header-toggle-bar" />
          <span className="header-toggle-bar" />
        </button>
        <nav className={`header-nav ${menuOpen ? 'header-nav-open' : ''}`}>
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`header-link ${activeSection === id ? 'header-link-active' : ''}`}
              onClick={(e) => handleNavClick(e, id)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
