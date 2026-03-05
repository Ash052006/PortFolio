import { resumeData } from '../../data/resumeData'
import './Footer.css'

export default function Footer() {
  const { name, email, github, linkedin, leetcode } = resumeData.contact
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-links">
          <a href={`mailto:${email}`}>{email}</a>
          {github && github !== '#' && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {linkedin && linkedin !== '#' && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {leetcode && leetcode !== '#' && (
            <a href={leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
            </a>
          )}
        </div>
        <p className="footer-copy">
          &copy; {year} {name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
