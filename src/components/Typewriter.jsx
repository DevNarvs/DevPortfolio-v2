import { useEffect, useState } from 'react'

/**
 * Cycles through an array of strings with a typing/erasing effect.
 * Used in the landing hero to rotate role titles.
 */
export default function Typewriter({ words, typeSpeed = 80, eraseSpeed = 40, pause = 1600, className = '' }) {
  const [index, setIndex] = useState(0)   // which word
  const [text, setText] = useState('')    // currently visible substring
  const [phase, setPhase] = useState('typing') // typing | pausing | erasing

  useEffect(() => {
    const current = words[index]

    if (phase === 'typing') {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setPhase('erasing'), pause)
      return () => clearTimeout(t)
    }

    if (phase === 'erasing') {
      if (text.length > 0) {
        const t = setTimeout(() => setText(current.slice(0, text.length - 1)), eraseSpeed)
        return () => clearTimeout(t)
      }
      setIndex((i) => (i + 1) % words.length)
      setPhase('typing')
    }
  }, [text, phase, index, words, typeSpeed, eraseSpeed, pause])

  return (
    <span className={className}>
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-neon-cyan ml-1 align-middle animate-pulse" />
    </span>
  )
}
