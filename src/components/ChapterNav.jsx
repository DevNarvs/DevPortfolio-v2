import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const chapters = [
  { id: 'beginning',  label: 'I. Beginning' },
  { id: 'discovery',  label: 'II. Discovery' },
  { id: 'choice',     label: 'III. The Choice' },
  { id: 'experience', label: '   The Paper Trail' },
  { id: 'builder',    label: 'IV. The Builder' },
  { id: 'future',     label: 'V. The Future' },
]

export default function ChapterNav() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed top-6 right-6 z-40">
      <button
        onClick={() => setOpen(!open)}
        className="glass px-4 py-2 text-xs font-mono tracking-widest hover:bg-white/10 transition"
      >
        {open ? 'CLOSE' : 'CHAPTERS'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass mt-2 p-3 min-w-[200px] space-y-1"
          >
            {chapters.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 text-sm hover:bg-white/10 rounded-lg transition"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
