import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { TechIcon } from '../lib/techIcons.jsx'

// Grouped by role — mirrors the "Tech Stack / Dev Tools / Additional" split on the resume.
const groups = [
  {
    title: 'Tech Stack',
    items: [
      { name: 'C#',               desc: 'Where I learned to think in objects and ship to real users.' },
      { name: 'MS SQL',           desc: 'Stored procs, joins, and the discipline of relational data.' },
      { name: 'Entity Framework', desc: 'ORM that taught me to stop writing the same SELECT twice.' },
      { name: 'ReactJS',          desc: 'Components and state — the shift from page to product.' },
      { name: 'NextJS',           desc: 'Full-stack React with the rough edges sanded off.' },
      { name: 'TypeScript',       desc: 'Types as a conversation with future-me.' },
      { name: 'TailwindCSS',      desc: 'Utility-first styling that actually scales.' },
      { name: 'ShadCN',           desc: 'Components I own, not packages I rent.' },
      { name: 'MaterialUI',       desc: 'The component library I reach for when speed matters.' },
      { name: 'Supabase',         desc: 'Postgres, Auth, Storage, and RLS — the indie stack.' },
      { name: 'Convex',           desc: 'Real-time backends without writing a single websocket.' },
    ],
  },
  {
    title: 'Developer Tools',
    items: [
      { name: 'Git',            desc: 'Version control as a safety net.' },
      { name: 'SSMS',           desc: 'Where I live when MS SQL is the backend.' },
      { name: 'Visual Studio',  desc: 'Home for C# and .NET work.' },
      { name: 'VS Code',        desc: 'Home for everything else.' },
      { name: 'Report Builder', desc: 'Pixel-perfect reports for real businesses.' },
      { name: 'DbForge',        desc: 'Database management beyond what SSMS offers.' },
    ],
  },
  {
    title: 'Additional Skills',
    items: [
      { name: 'UI/UX Design',    desc: 'Because good logic deserves good interfaces.' },
      { name: 'AI Engineering',  desc: 'Prompting, RAG, and building with LLMs.' },
      { name: 'PC Hardware',     desc: 'I build the machines I code on.' },
      { name: 'Networking',      desc: 'Packets, ports, and the layer underneath the app.' },
      { name: 'Troubleshooting', desc: 'The skill underneath all the other skills.' },
      { name: 'Photo Editing',   desc: 'A side craft that sharpens the eye for detail.' },
    ],
  },
]

export default function ChapterDiscovery() {
  return (
    <ChapterShell id="discovery" label="Chapter II" title="The Discovery" ghostNumber="02">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          From WinForms to web apps, from MS SQL to Convex — every tool taught me
          a different way to think about problems.
        </p>
      </Reveal>

      <div className="space-y-16">
        {groups.map((group, gi) => (
          <div key={group.title}>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <p className="font-mono text-xs tracking-[0.3em] text-neon-cyan uppercase">
                  {group.title}
                </p>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.items.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.05}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="glass shimmer-border p-6 h-full hover:glow-blue cursor-default group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition">
                        <TechIcon name={t.name} size={22} />
                      </div>
                      <h3 className="text-xl font-semibold group-hover:text-gradient transition">
                        {t.name}
                      </h3>
                    </div>
                    <p className="text-white/60 text-sm">{t.desc}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ChapterShell>
  )
}
