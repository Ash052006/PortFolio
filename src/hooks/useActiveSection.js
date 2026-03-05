import { useState, useEffect } from 'react'

const SECTION_IDS = [
  'hero',
  'about',
  'education',
  'projects',
  'skills',
  'interests',
  'achievements',
  'languages',
  'contact',
]

export function useActiveSection() {
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length === 0) return
        const byTop = [...visible].sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        )
        setActiveId(byTop[0].target.id)
      },
      { rootMargin: '-80px 0px -55% 0px', threshold: [0, 0.1, 0.5, 1] }
    )

    sections.forEach((el) => observer.observe(el))
    return () => sections.forEach((el) => observer.unobserve(el))
  }, [])

  return activeId
}
