import { motion } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import { TechIcon } from '../lib/techIcons.jsx'

const FACTS = [
  { label: 'Experience',  value: '1.5 yrs' },
  { label: 'Location',    value: 'Taytay, Rizal · PH' },
  { label: 'Availability', value: 'Actively Looking' },
  { label: 'Open To',     value: 'Any Junior Role' },
]

const PROJECTS = [
  {
    name: 'Kahidlaw Youth',
    year: '2026',
    role: 'Lead Developer',
    stack: ['React 18', 'TypeScript', 'Convex', 'TanStack', 'TailwindCSS'],
    impact: [
      'Community platform + full esports tournament management hub',
      'Real-time bracket updates, scores, and check-in via Convex',
      'Admin-editable CMS for every public section (hero, events, members, partners)',
    ],
    href: 'https://kahidlaw-youth.vercel.app/',
    image: '/kahidlaw.png',
  },
  {
    name: 'SK CMS',
    year: '2025',
    role: 'Full-Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'ShadCN'],
    impact: [
      'Production content management system for organization-driven platforms',
      'Role-based auth, modular form editors, file uploads, Row Level Security',
      'Replaced manual content updates with a clean admin dashboard',
    ],
    href: 'https://skcms.vercel.app/',
    image: '/sk-cms.png',
  },
  {
    name: 'Videoke Reservation & Printshop POS',
    year: '2024',
    role: 'Solo Developer (OJT)',
    stack: ['C# WinForms', 'MS SQL', 'GunaUI2'],
    impact: [
      'Desktop POS system deployed at a real videoke and printing business',
      'Time-slot reservations, check-in/out tracking, transaction processing',
      'Replaced paper-based scheduling with a unified database workflow',
    ],
    href: 'https://drive.google.com/drive/folders/1ipmpFv8fVWFzZcg4XOax-QAKWH26r3BO?usp=sharing',
  },
  {
    name: 'Asset Inventory & Employee Monitoring',
    year: '2024',
    role: 'Solo Developer (OJT)',
    stack: ['C# WinForms', 'MS SQL'],
    impact: [
      'Desktop system tracking company assets and employee accountability',
      'Serial-number catalog, assignment history, condition monitoring with repair alerts',
      'Used daily by CVM Finance IT department',
    ],
  },
]

const SKILLS = {
  'Languages & Frameworks': ['C#', 'TypeScript', 'ReactJS', 'NextJS', 'Entity Framework', 'TailwindCSS'],
  'Databases & Backend':    ['MS SQL', 'PostgreSQL', 'Supabase', 'Convex'],
  'UI & Tools':             ['ShadCN', 'MaterialUI', 'Git', 'Visual Studio', 'VS Code', 'SSMS', 'DbForge'],
  'Additional':             ['UI/UX Design', 'AI Engineering', 'Networking', 'Troubleshooting'],
}

const TESTIMONIALS = [
  {
    quote: '[Placeholder] Narvin shipped our internal inventory system faster than we expected and it became part of our daily workflow immediately.',
    author: '[Supervisor Name]',
    role: '[Role, Company]',
  },
  {
    quote: '[Placeholder] A rare mix of strong fundamentals and real ownership — he didn\'t just write code, he owned outcomes.',
    author: '[Mentor Name]',
    role: '[Role, Organization]',
  },
]

export default function QuickView({ onStoryMode }) {
  return (
    <div className="relative min-h-screen px-4 sm:px-8 py-16 sm:py-24">
      <div className="max-w-5xl mx-auto">

        {/* Top toolbar */}
        <div className="flex items-center justify-between mb-12">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-neon-cyan uppercase">
            Recruiter Quick-View
          </p>
          <button
            onClick={onStoryMode}
            className="font-mono text-[10px] sm:text-xs tracking-widest text-white/60 hover:text-neon-cyan transition"
          >
            ▶ view cinematic story
          </button>
        </div>

        {/* Hero */}
        <Reveal>
          <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center mb-16">
            {/* Neon-edge avatar — conic-gradient ring (cyan→violet) wrapping the photo */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="relative shrink-0"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 rounded-full blur-2xl bg-gradient-to-br from-neon-cyan/40 via-neon-violet/40 to-neon-blue/30 -z-0" />
              {/* Conic-gradient ring */}
              <div
                className="relative rounded-full p-[3px]"
                style={{
                  background:
                    'conic-gradient(from 180deg at 50% 50%, #22d3ee, #60a5fa, #a855f7, #22d3ee)',
                }}
              >
                <img
                  src="/profile.webp"
                  alt="Narvin Achacoso"
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover block bg-ink"
                  style={{ objectPosition: '50% 25%' }}
                />
              </div>
            </motion.div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 glass px-3 py-1 mb-4 text-[10px] font-mono tracking-widest">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400">AVAILABLE FOR WORK</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-2">Narvin F. Achacoso</h1>
              <p className="text-xl text-white/70 mb-4">Junior Software Developer</p>
              <p className="text-white/60 max-w-xl leading-relaxed">
                Full-stack developer with 1.5 years of experience shipping production systems in
                both modern web (React, TypeScript, Convex, Supabase) and desktop (C# WinForms,
                MS SQL). Currently an IT Developer at CVM Finance and Credit Corporation.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Quick facts */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16">
            {FACTS.map((f) => (
              <div key={f.label} className="glass p-4">
                <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-1">{f.label}</p>
                <p className="text-sm font-semibold">{f.value}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* CTA row */}
        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-3 mb-16">
            <motion.a
              href="mailto:achacosonarvin@gmail.com"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glass shine px-6 py-3 glow-violet font-medium"
            >
              ✉ Email Me
            </motion.a>
            <motion.a
              href="/Narvin-Achacoso-Resume.docx"
              download
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glass px-6 py-3 font-medium hover:bg-white/10"
            >
              ↓ Download Resume
            </motion.a>
            <motion.a
              href="https://github.com/DevNarvs"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glass px-6 py-3 font-medium hover:bg-white/10"
            >
              ↗ GitHub
            </motion.a>
          </div>
        </Reveal>

        {/* Projects */}
        <Reveal delay={0.2}>
          <h2 className="text-2xl font-bold mb-2">Featured Work</h2>
          <p className="text-white/50 text-sm mb-8">Four production systems I've shipped.</p>
        </Reveal>

        <div className="space-y-6 mb-16">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={0.1 + i * 0.08}>
              <div className="shimmer-border rounded-2xl">
                <motion.a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 4 }}
                  className="glass p-6 grid md:grid-cols-[200px_1fr] gap-6 relative hover:bg-white/5 transition"
                >
                  {p.image ? (
                    <div className="aspect-video md:aspect-auto md:h-full rounded-lg overflow-hidden bg-gradient-to-br from-neon-cyan/20 to-neon-violet/10">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-video md:aspect-auto md:h-full rounded-lg bg-gradient-to-br from-neon-violet/20 to-neon-blue/10 flex items-center justify-center">
                      <span className="font-mono text-xs text-white/40">DESKTOP · WINFORMS</span>
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-2xl font-semibold">{p.name}</h3>
                      <span className="font-mono text-xs text-neon-cyan">{p.year}</span>
                    </div>
                    <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4">{p.role}</p>
                    <ul className="space-y-1.5 mb-4">
                      {p.impact.map((line, idx) => (
                        <li key={idx} className="text-sm text-white/70 flex gap-2">
                          <span className="text-neon-cyan mt-1">▸</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-1 rounded bg-white/5 text-white/70">
                          <TechIcon name={s} size={11} />
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Skills */}
        <Reveal delay={0.2}>
          <h2 className="text-2xl font-bold mb-8">Skills</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4 mb-16">
          {Object.entries(SKILLS).map(([group, items], i) => (
            <Reveal key={group} delay={i * 0.08}>
              <div className="glass p-5 h-full">
                <p className="font-mono text-[10px] tracking-widest text-neon-cyan uppercase mb-3">{group}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="inline-flex items-center gap-1.5 text-xs font-mono px-2 py-1 rounded bg-white/5 text-white/80">
                      <TechIcon name={s} size={12} />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Experience + Education */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <Reveal>
            <div>
              <h2 className="text-2xl font-bold mb-6">Experience</h2>
              <div className="space-y-4">
                <div className="glass p-5">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-semibold">IT Developer</h3>
                    <span className="font-mono text-[10px] text-neon-cyan">Jan 2025 — Current</span>
                  </div>
                  <p className="text-white/60 text-sm">CVM Finance and Credit Corporation</p>
                </div>
                <div className="glass p-5">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-semibold">IT Developer (OJT)</h3>
                    <span className="font-mono text-[10px] text-white/40">Feb 2024 — May 2024</span>
                  </div>
                  <p className="text-white/60 text-sm">CVM Finance and Credit Corporation</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h2 className="text-2xl font-bold mb-6">Education</h2>
              <div className="space-y-4">
                <div className="glass p-5">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-semibold">BS Information Technology</h3>
                    <span className="font-mono text-[10px] text-white/40">2018 — 2024</span>
                  </div>
                  <p className="text-white/60 text-sm">STI College</p>
                </div>
                <div className="glass p-5">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-semibold">ICT</h3>
                    <span className="font-mono text-[10px] text-white/40">2016 — 2018</span>
                  </div>
                  <p className="text-white/60 text-sm">Daehan College of Business & Technology</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Testimonials */}
        <Reveal>
          <h2 className="text-2xl font-bold mb-2">What People Say</h2>
          <p className="text-white/40 text-xs mb-8 font-mono">Placeholders — to be replaced with real quotes.</p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="glass p-6 h-full">
                <p className="text-5xl text-neon-cyan leading-none mb-2">“</p>
                <p className="text-white/80 italic leading-relaxed mb-4">{t.quote}</p>
                <p className="text-sm font-semibold">{t.author}</p>
                <p className="text-xs text-white/40">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Footer CTA */}
        <Reveal>
          <div className="shimmer-border rounded-2xl">
            <div className="glass p-8 text-center relative">
              <p className="font-mono text-xs tracking-widest text-neon-cyan mb-3">READY TO TALK?</p>
              <h3 className="text-3xl sm:text-4xl font-bold text-gradient mb-4">Let's build something together.</h3>
              <p className="text-white/60 mb-6 max-w-xl mx-auto">
                I'm actively looking for junior roles — full-time, contract, or remote. Based in Taytay, Rizal and open to anything.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href="mailto:achacosonarvin@gmail.com" className="glass shine px-6 py-3 glow-violet font-medium">✉ achacosonarvin@gmail.com</a>
                <a href="tel:+639760769506" className="glass px-6 py-3 font-medium hover:bg-white/10">☎ +63 976 076 9506</a>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-16 text-center font-mono text-[10px] tracking-widest text-white/30">
          NARVIN F. ACHACOSO · 2026
        </p>
      </div>
    </div>
  )
}
