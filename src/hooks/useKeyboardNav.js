import { useEffect } from 'react'

const CHAPTER_IDS = ['beginning', 'discovery', 'choice', 'frontend-path', 'backend-path', 'builder', 'future']

/**
 * Arrow keys to jump between chapters, Escape to scroll to top.
 * Ignores keypresses while the user is typing in an input/textarea.
 */
export default function useKeyboardNav() {
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key === 'Escape') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return

      const sections = CHAPTER_IDS
        .map((id) => document.getElementById(id))
        .filter(Boolean)
      if (!sections.length) return

      // Find current section (the one whose top is closest above viewport mid)
      const mid = window.scrollY + window.innerHeight / 2
      let currentIdx = 0
      sections.forEach((s, i) => {
        if (s.offsetTop <= mid) currentIdx = i
      })

      const nextIdx = e.key === 'ArrowDown'
        ? Math.min(currentIdx + 1, sections.length - 1)
        : Math.max(currentIdx - 1, 0)

      e.preventDefault()
      sections[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
