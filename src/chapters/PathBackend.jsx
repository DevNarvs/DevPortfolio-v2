import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { ProjectShowcase } from '../components/ui/project-showcase.jsx'

const projects = [
  {
    title: 'Videoke Reservation & Printshop POS',
    year: '2024',
    stack: ['C# WinForms', 'MS SQL', 'GunaUI2'],
    description: 'Reservation and point-of-sale system for videoke rentals and print services. Time-slot booking, check-in/out tracking, and POS for photocopying, printing & binding.',
    link: 'https://drive.google.com/drive/folders/1ipmpFv8fVWFzZcg4XOax-QAKWH26r3BO?usp=sharing',
    image: '/printshop.jpg',
  },
  {
    title: 'Asset Inventory & Employee Monitoring',
    year: '2024',
    stack: ['C# WinForms', 'MS SQL'],
    description: 'Desktop system for managing company assets and tracking employee accountability. Asset catalogs, serial-number tracking, and condition monitoring with repair alerts.',
    link: 'https://drive.google.com/drive/folders/1PiglmwHzbUufFJvl_1uXyFzs-bnZu4uY?usp=sharing',
    image: '/cmv-inventory.jpg',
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

      <Reveal delay={0.4}>
        <ProjectShowcase projects={projects} heading="Selected Backend Work" accent="violet" />
      </Reveal>
    </ChapterShell>
  )
}
