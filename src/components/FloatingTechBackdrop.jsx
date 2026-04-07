import { motion } from 'framer-motion'
import { TechIcon } from '../lib/techIcons.jsx'

/**
 * Decorative tech icons in the background. Optimized: 4 icons (was 8),
 * transform-only y animation (no rotation — rotation + opacity compound
 * recalculations), and `will-change` for layer promotion.
 */
const ITEMS = [
  { name: 'React',       top: '12%', left: '6%',  size: 44, dur: 12 },
  { name: 'TypeScript',  top: '38%', left: '90%', size: 38, dur: 14 },
  { name: 'TailwindCSS', top: '68%', left: '5%',  size: 40, dur: 16 },
  { name: 'C#',          top: '86%', left: '88%', size: 42, dur: 13 },
]

export default function FloatingTechBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {ITEMS.map((item, i) => (
        <motion.div
          key={i}
          className="absolute opacity-[0.06]"
          style={{ top: item.top, left: item.left, willChange: 'transform' }}
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: item.dur, repeat: Infinity, ease: 'easeInOut' }}
        >
          <TechIcon name={item.name} size={item.size} />
        </motion.div>
      ))}
    </div>
  )
}
