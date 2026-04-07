import { useEffect, useRef } from 'react'

/**
 * A soft radial gradient that follows the cursor — like a flashlight
 * in a dark room. Uses a ref + rAF throttling so mouse events never
 * trigger React re-renders (pure DOM update = buttery smooth).
 */
export default function CursorSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(139, 92, 246, 0.12), rgba(59, 130, 246, 0.06) 40%, transparent 70%)`
          raf = 0
        })
      }
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1, mixBlendMode: 'screen' }}
    />
  )
}
