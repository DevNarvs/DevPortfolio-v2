import { useEffect, useState } from 'react'

// Classic: ↑ ↑ ↓ ↓ ← → ← → B A
const SEQUENCE = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

/**
 * Detects the Konami code. Returns a boolean that flips true when the
 * sequence is entered. Consumers can use it to reveal secrets.
 */
export default function useKonami() {
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    let progress = 0
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === SEQUENCE[progress]) {
        progress += 1
        if (progress === SEQUENCE.length) {
          setUnlocked(true)
          progress = 0
        }
      } else {
        progress = 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return unlocked
}
