import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { TechIcon } from '../lib/techIcons.jsx'

const projects = [
  {
    name: 'Kahidlaw Youth',
    year: '2026',
    stack: ['React 18', 'TypeScript', 'Convex', 'TanStack', 'Framer', 'TailwindCSS'],
    blurb: 'Community platform & esports tournament hub. Real-time brackets, scores, check-in management, and a full CMS — all powered by Convex for instant sync.',
    href: 'https://kahidlaw-youth.vercel.app/',
    image: '/kahidlaw.png',
  },
  {
    name: 'SK CMS',
    year: '2025',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'ShadCN'],
    blurb: 'Production CMS with role-based auth, modular form editors, file uploads, and Row Level Security. Built for organization-driven content management.',
    href: 'https://skcms.vercel.app/',
    image: '/sk-cms.png',
  },
]

export default function PathFrontend() {
  return (
    <ChapterShell id="frontend-path" label="Path A" title="The Pixels">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          I learned design systems. I built responsive interfaces. I obsessed over
          loading states and real-time sync until they felt invisible.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.15}>
            <div className="shimmer-border h-full rounded-2xl group">
            <motion.a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -10 }}
              className="glass p-6 h-full hover:glow-blue cursor-pointer flex flex-col relative"
            >
              <div className="aspect-video rounded-lg bg-gradient-to-br from-neon-cyan/30 to-neon-blue/20 mb-4 overflow-hidden relative">
                <img
                  src={p.image}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8 }}
                />
                <div className="absolute bottom-3 right-3 font-mono text-xs text-white/80 bg-ink/60 px-2 py-0.5 rounded">{p.year}</div>
              </div>
              <h3 className="text-2xl font-semibold mb-2 group-hover:text-gradient transition">{p.name}</h3>
              <p className="text-white/60 text-sm mb-4">{p.blurb}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.stack.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 text-xs font-mono px-2 py-1 rounded bg-white/5 text-neon-cyan">
                    <TechIcon name={s} size={12} />
                    {s}
                  </span>
                ))}
              </div>
              <p className="font-mono text-xs text-neon-cyan tracking-widest mt-auto pt-2">→ VISIT LIVE</p>
            </motion.a>
            </div>
          </Reveal>
        ))}
      </div>
    </ChapterShell>
  )
}
