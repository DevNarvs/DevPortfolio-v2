import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TechIcon } from '../../lib/techIcons.jsx'

const defaultProjects = [
  {
    title: 'Lumina',
    description: 'AI-powered design system generator.',
    year: '2024',
    link: '#',
    image:
      'https://plus.unsplash.com/premium_photo-1723489242223-865b4a8cf7b8?q=80&w=2670&auto=format&fit=crop',
  },
]

export function ProjectShowcase({ projects = defaultProjects, heading = 'Selected Work', accent = 'cyan' }) {
  const accentText = accent === 'violet' ? 'text-neon-violet' : 'text-neon-cyan'
  const accentBorder = accent === 'violet' ? 'border-neon-violet/40' : 'border-neon-cyan/40'
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const lerp = (start, end, factor) => start + (end - start) * factor

    const animate = () => {
      setSmoothPosition((prev) => ({
        x: lerp(prev.x, mousePosition.x, 0.15),
        y: lerp(prev.y, mousePosition.y, 0.15),
      }))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [mousePosition])

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
  }

  const handleMouseEnter = (index) => {
    setHoveredIndex(index)
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
    setIsVisible(false)
  }

  const containerRect = containerRef.current?.getBoundingClientRect()

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full max-w-6xl mx-auto px-6 py-16"
    >
      <h2 className="text-white/50 text-sm font-medium tracking-wide uppercase mb-8 font-mono">
        {heading}
      </h2>

      {/* Floating preview card */}
      <div
        className="pointer-events-none fixed z-50"
        style={{
          left: containerRect?.left ?? 0,
          top: containerRect?.top ?? 0,
          transform: `translate3d(${smoothPosition.x + 30}px, ${smoothPosition.y - 160}px, 0)`,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="relative">
          {/* Image card */}
          <div className={`relative w-[460px] h-[300px] bg-ink2 rounded-xl overflow-hidden border border-white/10 shadow-2xl ${accent === 'violet' ? 'glow-violet' : 'glow-blue'}`}>
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="absolute inset-0 transition-all duration-500 ease-out"
                style={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  transform: hoveredIndex === index ? 'scale(1)' : 'scale(1.1)',
                  filter: hoveredIndex === index ? 'none' : 'blur(10px)',
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${accent === 'violet' ? 'from-neon-violet/30 via-ink2 to-ink' : 'from-neon-cyan/30 via-ink2 to-ink'}`}>
                    <p className="font-mono text-[10px] tracking-[0.3em] text-white/40 mb-2">NO PREVIEW</p>
                    <h4 className="font-display text-2xl text-white/80 text-center px-6">{project.title}</h4>
                    <p className="font-mono text-xs text-white/30 mt-2">{project.year}</p>
                  </div>
                )}
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </div>

          {/* Orbiting tech-stack chips — wraps the image (CSS animated, immune to re-renders) */}
          {hoveredIndex !== null && projects[hoveredIndex]?.stack && (
            <div
              key={hoveredIndex}
              className="absolute top-1/2 left-1/2"
              style={{
                width: 0,
                height: 0,
                animation: 'showcase-orbit 24s linear infinite',
              }}
            >
              {projects[hoveredIndex].stack.map((tech, i, arr) => {
                const angle = (i / arr.length) * Math.PI * 2
                const rx = 290 // horizontal radius — clears the 460px-wide card
                const ry = 170 // vertical radius — sits closer to the top/bottom edges
                const x = Math.cos(angle) * rx
                const y = Math.sin(angle) * ry
                return (
                  <div
                    key={tech}
                    className="absolute"
                    style={{
                      left: x,
                      top: y,
                      animation: 'showcase-orbit 24s linear infinite reverse',
                    }}
                  >
                    <span
                      style={{ transform: 'translate(-50%, -50%)' }}
                      className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-ink2/90 backdrop-blur-sm border ${accentBorder} ${accentText} whitespace-nowrap shadow-lg`}
                    >
                      <TechIcon name={tech} size={11} />
                      {tech}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Project list */}
      <div className="space-y-0">
        {projects.map((project, index) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noreferrer noopener"
            className="group block"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="relative py-5 border-t border-white/10 transition-all duration-300 ease-out">
              <div
                className={`absolute inset-0 -mx-4 px-4 bg-white/5 rounded-lg transition-all duration-300 ease-out ${
                  hoveredIndex === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="inline-flex items-center gap-2">
                    <h3 className="text-white font-medium text-lg tracking-tight font-display">
                      <span className="relative">
                        {project.title}
                        <span
                          className={`absolute left-0 -bottom-0.5 h-px bg-white transition-all duration-300 ease-out ${
                            hoveredIndex === index ? 'w-full' : 'w-0'
                          }`}
                        />
                      </span>
                    </h3>

                    <ArrowUpRight
                      className={`w-4 h-4 text-white/50 transition-all duration-300 ease-out ${
                        hoveredIndex === index
                          ? 'opacity-100 translate-x-0 translate-y-0'
                          : 'opacity-0 -translate-x-2 translate-y-2'
                      }`}
                    />
                  </div>

                  <p
                    className={`text-sm mt-1 leading-relaxed transition-all duration-300 ease-out ${
                      hoveredIndex === index ? 'text-white/70' : 'text-white/50'
                    }`}
                  >
                    {project.description}
                  </p>

                  {project.stack && project.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          className={`inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 transition-colors duration-300 ${
                            hoveredIndex === index ? accentText : 'text-white/40'
                          }`}
                        >
                          <TechIcon name={s} size={10} />
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <span
                  className={`text-xs font-mono tabular-nums transition-all duration-300 ease-out ${
                    hoveredIndex === index ? 'text-white/60' : 'text-white/40'
                  }`}
                >
                  {project.year}
                </span>
              </div>
            </div>
          </a>
        ))}

        <div className="border-t border-white/10" />
      </div>
    </section>
  )
}
