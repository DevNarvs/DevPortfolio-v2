import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * FrameSequence — Apple-style scrollytelling.
 *
 * Preloads N image frames, then draws the correct one to a <canvas> based on
 * the user's scroll progress through a tall parent section. Sticky-pinned so
 * the canvas stays glued to the viewport while scroll drives playback.
 *
 * Why <canvas> and not <img src={...}>?
 *   Swapping an <img>'s src triggers layout + decode on the main thread and
 *   stutters at 60fps. Preloading every frame as Image objects, then calling
 *   ctx.drawImage() per scroll tick is essentially a GPU blit — orders of
 *   magnitude cheaper.
 *
 * Props:
 *   totalFrames    number of frames in the sequence
 *   frameSrc       function: (index 1-based, padded) => path to that frame
 *   width, height  source frame dimensions (for canvas backing store)
 *   onComplete     called when user finishes scrolling through the section
 */
export default function FrameSequence({
  totalFrames = 241,
  frameSrc = (i) => `/frames/frame_${String(i).padStart(4, '0')}.webp`,
  width = 1300,
  height = 708,
  onComplete,
}) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const imagesRef = useRef([])           // Image[] — kept in a ref so they don't re-render
  const currentFrameRef = useRef(1)
  const [loaded, setLoaded] = useState(0)
  const [ready, setReady] = useState(false)

  // Drive playback from scroll progress through the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Visible immediately, fades out as user scrolls past 70%
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7, 0.95], [1, 1, 0])
  const titleY = useTransform(scrollYProgress, [0, 0.7], [0, -40])

  // ─── Preload all frames ──────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false
    let count = 0
    const imgs = new Array(totalFrames)

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      img.src = frameSrc(i)
      img.onload = img.onerror = () => {
        if (cancelled) return
        count++
        setLoaded(count)
        if (count === totalFrames) {
          setReady(true)
          // Draw frame 1 immediately so users see *something* the moment scroll starts
          drawFrame(1)
        }
      }
      imgs[i - 1] = img
    }
    imagesRef.current = imgs

    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalFrames])

  // ─── Draw the requested frame to canvas ──────────────────────────────────
  const drawFrame = (frameNum) => {
    const canvas = canvasRef.current
    const img = imagesRef.current[frameNum - 1]
    if (!canvas || !img || !img.complete) return
    const ctx = canvas.getContext('2d')

    // Cover-fit: scale up to fill the canvas while preserving aspect ratio
    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth || width
    const ih = img.naturalHeight || height
    const scale = Math.max(cw / iw, ch / ih)
    const dw = iw * scale
    const dh = ih * scale
    const dx = (cw - dw) / 2
    const dy = (ch - dh) / 2

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, dx, dy, dw, dh)
  }

  // ─── React to scroll ──────────────────────────────────────────────────────
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (p) => {
      // Clamp to [1..totalFrames] and round to integer frame
      const frameNum = Math.min(
        totalFrames,
        Math.max(1, Math.floor(p * (totalFrames - 1)) + 1)
      )
      if (frameNum !== currentFrameRef.current) {
        currentFrameRef.current = frameNum
        drawFrame(frameNum)
      }
      // Notify when finished (last 2% so it triggers reliably)
      if (p > 0.98 && onComplete) onComplete()
    })
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollYProgress, totalFrames])

  // ─── Resize canvas to match viewport, then redraw ────────────────────────
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = '100vw'
      canvas.style.height = '100vh'
      drawFrame(currentFrameRef.current)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [ready])

  const pct = Math.round((loaded / totalFrames) * 100)

  return (
    <section
      ref={sectionRef}
      // 400vh = 4 viewport-heights of scroll runway. Tune to taste:
      //   shorter = faster playback, longer = more cinematic / time to read copy
      className="relative h-[400vh] w-full"
    >
      {/* Sticky stage — pinned to viewport while parent scrolls */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: ready ? 1 : 0, transition: 'opacity 600ms ease-out' }}
        />

        {/* Letterbox-style top/bottom gradients — keep the laptop in the
            middle of the frame fully visible, anchor text in the dark zones */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink via-ink/80 to-transparent pointer-events-none" />

        {/* Loader — visible until all frames decoded */}
        {!ready && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <div className="font-mono text-[10px] sm:text-xs tracking-[0.4em] text-neon-cyan uppercase mb-4">
              Initializing sequence
            </div>
            <div className="w-48 h-[2px] bg-white/10 overflow-hidden">
              <div
                className="h-full bg-neon-cyan transition-all duration-150"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="font-mono text-[10px] text-white/40 mt-3 tabular-nums">
              {loaded} / {totalFrames}
            </div>
          </div>
        )}

        {/* Scroll-driven caption — anchored bottom-left so it never collides
            with the laptop in the center of the frame. */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute left-6 sm:left-12 bottom-16 sm:bottom-20 z-10 max-w-md pointer-events-none"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-neon-cyan/70" />
            <p className="font-mono text-[10px] tracking-[0.4em] text-neon-cyan uppercase">
              Chapter 0 · Boot sequence
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-tight">
            Every line of code<br />tells a story.
          </h2>
        </motion.div>

        {/* Subtle scroll cue — bottom-right, opposite the title */}
        <motion.div
          style={{ opacity: titleOpacity }}
          className="absolute right-6 sm:right-12 bottom-16 sm:bottom-20 z-10 pointer-events-none"
        >
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-white/50 uppercase">
            <span>scroll</span>
            <span className="h-px w-8 bg-white/30" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
