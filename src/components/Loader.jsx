import { useState, useEffect } from 'react'
import { resumeData } from '../data/resumeData'
import './Loader.css'

const LOADING_PHASE_MS = 2200
const REVEAL_PHASE_MS = 2800
const REVEAL_EXIT_MS = 500

export default function Loader({ onComplete }) {
  const [phase, setPhase] = useState('loading')
  const [isExiting, setIsExiting] = useState(false)
  const nameParts = resumeData.contact.name.split(' ')
  const firstName = nameParts[0] ?? ''
  const lastName = nameParts.slice(1).join(' ') || ''
  const loadingTitle = firstName.toUpperCase()

  useEffect(() => {
    const toReveal = setTimeout(() => setPhase('reveal'), LOADING_PHASE_MS)
    return () => clearTimeout(toReveal)
  }, [])

  useEffect(() => {
    if (phase !== 'reveal') return
    const startExit = setTimeout(() => setIsExiting(true), REVEAL_PHASE_MS - REVEAL_EXIT_MS)
    const done = setTimeout(() => onComplete?.(), REVEAL_PHASE_MS)
    return () => {
      clearTimeout(startExit)
      clearTimeout(done)
    }
  }, [phase, onComplete])

  return (
    <div className={`loader ${isExiting ? 'loader-exit' : ''}`} aria-hidden>
      {phase === 'loading' && (
        <div className="loader-loading">
          <div className="loader-ring-wrap">
            <svg className="loader-ring" viewBox="0 0 200 200" aria-hidden>
              <circle
                className="loader-ring-track"
                cx="100"
                cy="100"
                r="88"
                fill="none"
                strokeWidth="1.5"
                strokeDasharray="4 10"
              />
            </svg>
            <div className="loader-dots">
              <span className="loader-dot loader-dot-1" />
              <span className="loader-dot loader-dot-2" />
            </div>
          </div>
          <h1 className="loader-loading-title">{loadingTitle}</h1>
          <p className="loader-loading-text">Loading assets</p>
        </div>
      )}

      {phase === 'reveal' && (
        <div className="loader-content">
          <div className="loader-name">
            <span className="loader-name-part loader-name-first">{firstName}</span>
            <span className="loader-name-part loader-name-last">{lastName}</span>
          </div>
          <div className="loader-line" />
          <p className="loader-tagline">{resumeData.contact.title}</p>
        </div>
      )}
    </div>
  )
}
