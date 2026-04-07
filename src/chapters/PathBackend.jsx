import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { TechIcon } from '../lib/techIcons.jsx'

const projects = [
  {
    name: 'Videoke Reservation & Printshop POS',
    year: '2024',
    stack: ['C# WinForms', 'MS SQL', 'GunaUI2'],
    blurb: 'Reservation and point-of-sale system for videoke rentals and print services. Time-slot booking, check-in/out tracking, and POS for photocopying, printing & binding.',
    href: 'https://drive.google.com/drive/folders/1ipmpFv8fVWFzZcg4XOax-QAKWH26r3BO?usp=sharing',
  },
  {
    name: 'Asset Inventory & Employee Monitoring',
    year: '2024',
    stack: ['C# WinForms', 'MS SQL'],
    blurb: 'Desktop system for managing company assets and tracking employee accountability. Asset catalogs, serial-number tracking, and condition monitoring with repair alerts.',
    href: 'https://drive.google.com/drive/folders/1PiglmwHzbUufFJvl_1uXyFzs-bnZu4uY?usp=sharing',
  },
]

export default function PathBackend() {
  return (
    <ChapterShell id="backend-path" label="Path B" title="The Engine">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          Before the web work, there were desktop systems running on real office PCs.
          C#, MS SQL, and the discipline of building software people depend on every day.
        </p>
      </Reveal>

      {/* Animated data-flow diagram */}
      <Reveal delay={0.3}>
        <div className="glass p-8 mb-12">
          <p className="font-mono text-xs text-neon-cyan mb-6 tracking-widest">SYSTEM FLOW</p>
          <div className="flex items-center justify-between gap-4 text-center">
            {['User', 'WinForms', 'Service', 'MS SQL', 'Reports'].map((node, i) => (
              <div key={node} className="flex items-center gap-4 flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, type: 'spring' }}
                  className="flex-1 py-3 px-2 rounded-lg bg-white/5 border border-white/10 font-mono text-sm"
                >
                  {node}
                </motion.div>
                {i < 4 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 + 0.1, duration: 0.3 }}
                    className="h-[2px] w-6 bg-gradient-to-r from-neon-cyan to-neon-violet origin-left"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.12}>
            <div className="shimmer-border h-full rounded-2xl group">
            <motion.a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -10 }}
              className="glass p-6 h-full hover:glow-violet cursor-pointer block relative"
            >
              <div className="font-mono text-xs text-neon-violet mb-3">// {p.year}</div>
              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <p className="text-white/60 text-sm mb-4">{p.blurb}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.stack.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 text-xs font-mono px-2 py-1 rounded bg-white/5 text-neon-violet">
                    <TechIcon name={s} size={12} />
                    {s}
                  </span>
                ))}
              </div>
              <p className="font-mono text-xs text-neon-violet tracking-widest">→ VIEW PROJECT</p>
            </motion.a>
            </div>
          </Reveal>
        ))}
      </div>
    </ChapterShell>
  )
}
