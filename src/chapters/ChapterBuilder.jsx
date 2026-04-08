import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { ProjectShowcase } from '../components/ui/project-showcase.jsx'

const metrics = [
  { value: '4+',  label: 'Projects shipped' },
  { value: '8+',  label: 'Technologies' },
  { value: '2yr', label: 'Professional XP' },
  { value: '∞',   label: 'Bugs squashed' },
]

// All shipped work — desktop and web on one timeline. This is the convergence
// the chapter promises: "desktop systems and modern web apps stop being separate
// worlds." Ordered newest → oldest so the most recent work greets the eye.
const allProjects = [
  {
    title: 'Kahidlaw Youth — Community Platform & Esports Hub',
    year: '2026',
    description:
      'Full-stack community + esports tournament platform. Real-time brackets, score tracking, check-in management, stream embeds, and an admin-editable CMS for every public section.',
    link: 'https://kahidlaw-youth.vercel.app/',
    image: '/kahidlaw.png',
    stack: ['React 18', 'TypeScript', 'Vite', 'Convex', 'TanStack', 'TailwindCSS', 'ShadCN', 'Framer', 'Recharts'],
  },
  {
    title: 'SK CMS',
    year: '2025',
    description: 'Production CMS with role-based auth, modular form editors, file uploads, and Row Level Security — built for organization-driven content management.',
    link: 'https://skcms.vercel.app/',
    image: '/sk-cms.png',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'ShadCN', 'TailwindCSS'],
  },
  {
    title: 'Videoke Reservation & Printshop POS',
    year: '2024',
    description: 'Desktop reservation + point-of-sale system for videoke rentals and print services. Time-slot booking, check-in/out tracking, and POS for photocopying, printing & binding.',
    link: 'https://drive.google.com/drive/folders/1ipmpFv8fVWFzZcg4XOax-QAKWH26r3BO?usp=sharing',
    image: '/printshop.jpg',
    stack: ['C# WinForms', 'MS SQL', 'GunaUI2'],
  },
  {
    title: 'Asset Inventory & Employee Monitoring',
    year: '2024',
    description: 'Desktop system for managing company assets and tracking employee accountability. Asset catalogs, serial-number tracking, and condition monitoring with repair alerts.',
    link: 'https://drive.google.com/drive/folders/1PiglmwHzbUufFJvl_1uXyFzs-bnZu4uY?usp=sharing',
    image: '/cmv-inventory.jpg',
    stack: ['C# WinForms', 'MS SQL'],
  },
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
        <p className="font-mono text-xs tracking-widest text-neon-cyan mb-4 text-center">
          THE CONVERGENCE · DESKTOP + WEB · ONE TIMELINE
        </p>
        <ProjectShowcase projects={allProjects} heading="Everything Shipped" accent="cyan" />
      </Reveal>
    </ChapterShell>
  )
}
