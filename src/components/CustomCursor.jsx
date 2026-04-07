import { useEffect, useRef, useState } from 'react'

/**
 * Two-part cursor: a small dot that tracks the mouse exactly, and a
 * larger ring that lags behind with spring-like easing. The ring expands
 * and changes color when hovering interactive elements.
 *
 * Hidden on touch devices (no hover = no point).
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Skip on touch-primary devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let raf = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`
      if (!visible) setVisible(true)
    }

    const animate = () => {
      // Ring lags behind with easing — creates the "following" feel
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    // Scale ring when hovering interactive targets
    const onOver = (e) => {
      const target = e.target
      if (target.closest('a, button, [role="button"], input, textarea')) {
        ring.classList.add('cursor-ring-hover')
      } else {
        ring.classList.remove('cursor-ring-hover')
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [visible])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-neon-cyan pointer-events-none"
        style={{
          zIndex: 9999,
          marginLeft: -3,
          marginTop: -3,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-neon-cyan pointer-events-none cursor-ring"
        style={{
          zIndex: 9999,
          marginLeft: -16,
          marginTop: -16,
          opacity: visible ? 0.6 : 0,
          transition: 'opacity 0.3s, width 0.25s, height 0.25s, margin 0.25s, background-color 0.25s',
        }}
      />
    </>
  )
}
