import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'

/**
 * Chapter III — THE CHOICE
 *
 * This is the branching moment. The user picks Frontend or Backend, and the
 * story below this section adapts. The actual `setPath` call is wired in App.jsx.
 *
 * 👉 LEARNING MODE — YOUR CONTRIBUTION:
 *    The PathPortal component below renders one of the two choices, but the
 *    `handleChoose` handler is intentionally left for YOU to write.
 *    See the TODO inside the component.
 */
export default function ChapterChoice({ path, setPath }) {
  return (
    <ChapterShell id="choice" label="Chapter III" title="The Choice" ghostNumber="03">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          Every developer reaches a fork. Pixels, or processes. Interfaces, or infrastructure.
          Pick a path — but know you can always come back.
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
        <PathPortal
          id="frontend"
          title="Frontend"
          subtitle="The Pixels"
          tagline="React, Next, TypeScript — the modern web work I do today."
          accent="from-neon-cyan to-neon-blue"
          active={path === 'frontend'}
          onChoose={setPath}
        />
        <PathPortal
          id="backend"
          title="Backend"
          subtitle="Desktop & Systems"
          tagline="C# WinForms, MS SQL, Entity Framework — the systems I cut my teeth on."
          accent="from-neon-violet to-neon-blue"
          active={path === 'backend'}
          onChoose={setPath}
        />
      </div>

      {path && (
        <Reveal delay={0.2}>
          <p className="mt-12 text-center font-mono text-sm text-neon-cyan tracking-widest">
            ↓  scroll to continue the {path} path  ↓
          </p>
        </Reveal>
      )}
    </ChapterShell>
  )
}

function PathPortal({ id, title, subtitle, tagline, accent, active, onChoose }) {
  const handleChoose = () => {
    onChoose(id)
    // 350ms = long enough for React to mount the new chapters AND for the
    // user to register their click as cause-and-effect. Feels cinematic.
    setTimeout(() => {
      // Scroll to the matching path section, or fall back to Experience chapter
      const target = document.getElementById(`${id}-path`) || document.getElementById('experience')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 350)
  }

  return (
    <motion.button
      onClick={handleChoose}
      whileHover={{ scale: 1.03, y: -6 }}
      whileTap={{ scale: 0.98 }}
      className={`relative glass shimmer-border shine p-6 sm:p-10 text-left overflow-hidden group ${
        active ? 'ring-2 ring-neon-cyan' : ''
      }`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-20 transition duration-500`}
      />
      <p className="font-mono text-xs tracking-[0.3em] text-white/40 mb-3">{subtitle.toUpperCase()}</p>
      <h3 className={`text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-br ${accent} bg-clip-text text-transparent`}>
        {title}
      </h3>
      <p className="text-white/60 text-lg leading-relaxed">{tagline}</p>
      <p className="mt-8 font-mono text-xs tracking-widest text-white/40 group-hover:text-white transition">
        {active ? '✓ CHOSEN' : '→ ENTER PATH'}
      </p>
    </motion.button>
  )
}
