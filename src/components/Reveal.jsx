import { useReveal } from '../hooks/useReveal'
import './Reveal.css'

export default function Reveal({ children, className = '', stagger = false, delay = 0 }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${stagger ? 'reveal-stagger' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
