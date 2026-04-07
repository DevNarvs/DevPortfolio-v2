import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { TechIcon } from '../lib/techIcons.jsx'

const metrics = [
  { value: '4+',  label: 'Projects shipped' },
  { value: '8+',  label: 'Technologies' },
  { value: '2yr', label: 'Professional XP' },
  { value: '∞',   label: 'Bugs squashed' },
]

export default function ChapterBuilder() {
  return (
    <ChapterShell id="builder" label="Chapter IV" title="The Builder" ghostNumber="04">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          Desktop systems and modern web apps stop being separate worlds —
          they become one fluent language for building software end-to-end.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {metrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.1}>
            <motion.div whileHover={{ scale: 1.05 }} className="glass p-6 text-center">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{m.value}</div>
              <div className="text-xs font-mono tracking-widest text-white/50 uppercase">{m.label}</div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <a
          href="https://kahidlaw-youth.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="glass shimmer-border shine p-8 block hover:bg-white/10 transition group"
        >
          <p className="font-mono text-xs tracking-widest text-neon-cyan mb-4">FEATURED · FULL-STACK · 2026</p>
          <h3 className="text-3xl font-bold mb-3 group-hover:text-gradient transition">
            Kahidlaw Youth — Community Platform & Esports Hub
          </h3>
          <p className="text-white/70 mb-6 max-w-3xl">
            A comprehensive web application serving as both a public-facing organization
            site and a full-featured esports tournament management platform. Real-time
            brackets, score tracking, check-in management, stream embeds, and an
            admin-editable CMS for every section of the site.
          </p>
          <div className="flex gap-3 flex-wrap mb-4">
            {['React 18', 'TypeScript', 'Vite', 'Convex', 'TanStack', 'TailwindCSS', 'ShadCN', 'Framer', 'Recharts'].map((s) => (
              <span key={s} className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <TechIcon name={s} size={14} />
                {s}
              </span>
            ))}
          </div>
          <p className="font-mono text-xs text-neon-cyan tracking-widest">→ kahidlaw-youth.vercel.app</p>
        </a>
      </Reveal>
    </ChapterShell>
  )
}
