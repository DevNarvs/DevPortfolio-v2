import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'

const experience = [
  {
    role: 'IT Developer',
    company: 'CVM Finance and Credit Corporation',
    dept: 'Information Technology Group',
    period: 'Jan 2025 — Present',
    blurb: 'Building and maintaining internal systems for a finance and credit corporation. Full ownership of features from requirements to deployment.',
    current: true,
  },
  {
    role: 'IT Developer (OJT)',
    company: 'CVM Finance and Credit Corporation',
    dept: 'Information Technology Group',
    period: 'Feb 2024 — May 2024',
    blurb: 'On-the-Job Training. Shipped C# WinForms systems — Videoke Reservation POS and Asset Inventory Monitoring — that real employees use daily.',
  },
]

const certifications = [
  { name: 'SAP Business One — Implementation & Support', org: 'STI College', year: 'Dec 2022' },
  { name: 'SAP Business One — Logistics & Financials',   org: 'STI College', year: 'Jun 2022' },
  { name: 'Google I/O',                                   org: 'Daehan College of Business & Technology', year: 'Nov 2018' },
]

const education = [
  { degree: 'BS Information Technology', school: 'Systems Technology Institute (STI College)', year: '2018 — 2024' },
  { degree: 'Information & Communication Technology', school: 'Daehan College of Business & Technology', year: '2016 — 2018' },
]

export default function ChapterExperience() {
  return (
    <ChapterShell id="experience" label="Interlude" title="The Paper Trail" ghostNumber="III½">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          Before we continue the story — the official record. Where I worked,
          where I studied, and the training along the way.
        </p>
      </Reveal>

      {/* Work */}
      <Reveal delay={0.1}>
        <p className="font-mono text-xs tracking-[0.3em] text-neon-cyan uppercase mb-6">Experience</p>
      </Reveal>
      <div className="space-y-4 mb-16">
        {experience.map((e, i) => (
          <Reveal key={e.period} delay={i * 0.1}>
            <div className="shimmer-border rounded-2xl">
              <motion.div whileHover={{ x: 4 }} className="glass p-6 relative">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-semibold">{e.role}</h3>
                      {e.current && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan tracking-widest">CURRENT</span>
                      )}
                    </div>
                    <p className="text-white/70 text-sm">{e.company} · <span className="text-white/50">{e.dept}</span></p>
                  </div>
                  <p className="font-mono text-xs text-neon-cyan">{e.period}</p>
                </div>
                <p className="text-white/60 text-sm mt-3">{e.blurb}</p>
              </motion.div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <Reveal delay={0.1}>
        <p className="font-mono text-xs tracking-[0.3em] text-neon-cyan uppercase mb-6">Education</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-4 mb-16">
        {education.map((ed, i) => (
          <Reveal key={ed.school} delay={i * 0.1}>
            <div className="shimmer-border rounded-2xl h-full">
              <div className="glass p-6 h-full relative">
                <h3 className="text-lg font-semibold mb-1">{ed.degree}</h3>
                <p className="text-white/60 text-sm">{ed.school}</p>
                <p className="font-mono text-xs text-neon-cyan mt-3">{ed.year}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Certifications */}
      <Reveal delay={0.1}>
        <p className="font-mono text-xs tracking-[0.3em] text-neon-cyan uppercase mb-6">Training & Seminars</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.08}>
            <div className="glass p-5 h-full hover:bg-white/10 transition">
              <p className="text-sm font-semibold mb-2 leading-snug">{c.name}</p>
              <p className="text-xs text-white/60">{c.org}</p>
              <p className="font-mono text-[10px] text-neon-cyan mt-3 tracking-widest">{c.year}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </ChapterShell>
  )
}
