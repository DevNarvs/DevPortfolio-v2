import { motion, AnimatePresence } from 'framer-motion'
import useKonami from '../hooks/useKonami.js'

/**
 * Easter egg: press the Konami code to see a secret achievement toast.
 * ↑ ↑ ↓ ↓ ← → ← → B A
 */
export default function KonamiToast() {
  const unlocked = useKonami()

  return (
    <AnimatePresence>
      {unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 shimmer-border rounded-2xl"
        >
          <div className="glass px-6 py-4 flex items-center gap-4 relative">
            <div className="text-3xl">🏆</div>
            <div>
              <p className="font-mono text-xs tracking-widest text-neon-cyan">ACHIEVEMENT UNLOCKED</p>
              <p className="text-sm font-semibold mt-1">The Konami Code Survivor</p>
              <p className="text-xs text-white/50 mt-0.5">You found a secret. Hi there 👋</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
