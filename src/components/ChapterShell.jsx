import Reveal from './Reveal.jsx'

// Standard chapter layout: full-screen min-height, centered, label + title + body.
// The `ghostNumber` prop (e.g. "01") renders a huge outlined digit behind the title.
export default function ChapterShell({ id, label, title, ghostNumber, children }) {
  return (
    <section id={id} className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-24 sm:py-32 overflow-hidden">
      {ghostNumber && <div className="ghost-number">{ghostNumber}</div>}
      <div className="max-w-6xl w-full relative z-10">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-neon-cyan to-transparent" />
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-neon-cyan uppercase">{label}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-8 sm:mb-12 text-gradient leading-[1.1]">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
