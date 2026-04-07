import { motion } from 'framer-motion'
import Typewriter from '../components/Typewriter.jsx'

export default function Landing({ onStart, onQuickView }) {
  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      {/* Pulsing gradient orb */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-neon-violet/30 via-neon-blue/20 to-transparent blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1.2 }}
        className="relative font-mono text-[10px] sm:text-sm tracking-[0.3em] sm:tracking-[0.4em] text-neon-cyan mb-6 uppercase text-center px-4"
      >
        Narvin F. Achacoso ·&nbsp;
        <Typewriter
          words={['Software Developer', 'Full-Stack Builder', 'Problem Solver', 'UI Craftsman']}
        />
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 1.2 }}
        className="relative text-5xl sm:text-6xl md:text-8xl font-bold text-gradient mb-10 sm:mb-12"
      >
        This is my journey.
      </motion.h1>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
        className="relative glass shine shimmer-border px-10 py-4 text-lg font-medium glow-violet hover:bg-white/10 transition"
      >
        ▶  Start the Story
      </motion.button>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.8 }}
        whileHover={{ opacity: 1, y: -2 }}
        onClick={onQuickView}
        className="relative mt-8 font-mono text-[11px] tracking-widest text-white/50 hover:text-neon-cyan transition underline underline-offset-4 decoration-white/20 hover:decoration-neon-cyan"
      >
        skip the story — recruiter quick-view →
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 3.5, duration: 1 }}
        className="absolute bottom-10 font-mono text-xs tracking-widest text-white/40 text-center px-4"
      >
        scroll begins after you press start
      </motion.p>
    </motion.section>
  )
}
