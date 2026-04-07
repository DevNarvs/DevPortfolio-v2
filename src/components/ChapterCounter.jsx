import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CHAPTERS = [
  { id: 'beginning',     num: '01',  label: 'Beginning' },
  { id: 'discovery',     num: '02',  label: 'Discovery' },
  { id: 'choice',        num: '03',  label: 'The Choice' },
  { id: 'frontend-path', num: '03',  label: 'The Pixels' },
  { id: 'backend-path',  num: '03',  label: 'The Engine' },
  { id: 'experience',    num: '03½', label: 'Paper Trail' },
  { id: 'builder',       num: '04',  label: 'The Builder' },
  { id: 'future',        num: '05',  label: 'The Future' },
]

/**
 * Big corner chapter indicator. Uses IntersectionObserver to detect
 * which chapter is most in view and updates reactively. Only renders
 * after the user starts the story.
 */
export default function ChapterCounter() {
  const [active, setActive] = useState(CHAPTERS[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find entry with highest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) {
          const match = CHAPTERS.find((c) => c.id === visible.target.id)
          if (match) setActive(match)
        }
      },
      { threshold: [0.3, 0.6] },
    )

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none pointer-events-none hidden sm:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="flex items-end gap-3"
        >
          <span className="font-display text-6xl md:text-7xl font-bold text-gradient leading-none">
            {active.num}
          </span>
          <div className="pb-2">
            <p className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">chapter</p>
            <p className="font-mono text-xs tracking-widest text-white/70 uppercase">{active.label}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
