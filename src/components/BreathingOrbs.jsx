import { motion } from 'framer-motion'

/**
 * Slow drifting color orbs. Optimized: 2 orbs (not 3), smaller blur,
 * transform-only animation (no scale — scale triggers layout recalc on
 * blurred elements). `will-change` hints the browser to promote these
 * to their own compositor layer once.
 */
const ORBS = [
  { top: '15%', left: '-5%', size: 500, color: 'rgba(139, 92, 246, 0.22)', dur: 24 },
  { top: '60%', left: '70%', size: 550, color: 'rgba(59, 130, 246, 0.18)', dur: 28 },
]

export default function BreathingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
      {ORBS.map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            top: o.top,
            left: o.left,
            width: o.size,
            height: o.size,
            background: `radial-gradient(circle, ${o.color} 0%, transparent 65%)`,
            filter: 'blur(40px)',
            willChange: 'transform',
          }}
          animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: o.dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
