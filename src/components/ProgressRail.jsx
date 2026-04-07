import { motion, useScroll } from 'framer-motion'

// Top-of-page episode progress bar — like Netflix's red bar.
export default function ProgressRail() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
