import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Brief first-paint loading splash. Dismisses after 1.2s or when all
 * images have loaded, whichever comes first.
 */
export default function LoadingScreen() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Max 1.2s wait even if assets are slow
    const timeout = setTimeout(() => setDone(true), 1200)
    // Also dismiss as soon as window load fires
    if (document.readyState === 'complete') {
      setTimeout(() => setDone(true), 600)
    } else {
      window.addEventListener('load', () => setDone(true), { once: true })
    }
    return () => clearTimeout(timeout)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-full border-2 border-white/10 border-t-neon-cyan mb-6"
          />
          <p className="font-mono text-xs tracking-[0.3em] text-white/50 uppercase">Loading the story…</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
