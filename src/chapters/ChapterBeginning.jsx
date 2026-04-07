import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'

const milestones = [
  { year: '2016', text: 'Started ICT at Daehan College of Business & Technology — first taste of code, hardware, and the world behind the screen.' },
  { year: '2018', text: 'Enrolled in BSIT at STI College. The shift from "user" to "builder" became permanent.' },
  { year: '2022', text: 'SAP Business One training — Logistics, Financials, Implementation. Learned how real businesses actually run on software.' },
  { year: '2024', text: 'OJT at CVM Finance and Credit Corporation. Shipped C# WinForms systems used by real employees, every day.' },
  { year: '2025', text: 'Hired full-time as IT Developer at CVM. The training wheels came off.' },
  { year: '2026', text: 'Building Kahidlaw Youth — a real-time community + esports platform with React, TypeScript, and Convex.' },
]

export default function ChapterBeginning() {
  return (
    <ChapterShell id="beginning" label="Chapter I" title="The Beginning" ghostNumber="01">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16 leading-relaxed">
          Every developer has an origin story. Mine started in Taytay, Rizal with a
          single question: <em className="text-neon-cyan">"how does this work?"</em>
        </p>
      </Reveal>

      <div className="relative pl-8 border-l border-white/10 space-y-12">
        {milestones.map((m, i) => (
          <Reveal key={m.year} delay={i * 0.15}>
            <div className="relative">
              <div className="absolute -left-[42px] top-2 w-3 h-3 rounded-full bg-neon-blue glow-blue" />
              <p className="font-mono text-sm text-neon-cyan mb-1">{m.year}</p>
              <p className="text-lg text-white/80">{m.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </ChapterShell>
  )
}
