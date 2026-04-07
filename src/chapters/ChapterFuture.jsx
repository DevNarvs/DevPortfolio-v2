import { useState } from 'react'
import { motion } from 'framer-motion'
import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'

// Web3Forms access key — replace with your own from web3forms.com
// For now this is a placeholder; form submits will succeed only with a real key.
const WEB3FORMS_KEY = 'REPLACE_WITH_YOUR_WEB3FORMS_KEY'

export default function ChapterFuture({ onReplay }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const formData = new FormData(e.target)
    formData.append('access_key', WEB3FORMS_KEY)
    formData.append('from_name', 'Portfolio Contact')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        setStatus('sent')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <ChapterShell id="future" label="Chapter V" title="The Future" ghostNumber="05">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-12 leading-relaxed">
          The story isn't finished. I'm still learning, still shipping, still chasing
          the next "how does this work?" Maybe the next chapter is one we write together.
        </p>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-8">
        <Reveal delay={0.4}>
          <div className="h-full">
            <div className="glass p-8 sm:p-10 relative h-full">
              <h3 className="text-3xl font-bold mb-2 text-gradient">Let's build something together.</h3>
              <p className="text-sm text-white/50 mb-6 font-mono">Taytay, Rizal · Philippines</p>

              <form onSubmit={handleSubmit} className="space-y-4 mb-6">
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition"
                />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Your email"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition"
                />
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="What are we building?"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition resize-none"
                />
                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block text-center w-full glass shine py-4 font-medium glow-violet hover:bg-white/10 disabled:opacity-50"
                >
                  {status === 'sending' && 'Sending…'}
                  {status === 'sent' && '✓ Sent! I\'ll reply soon.'}
                  {status === 'error' && '✗ Something went wrong. Email me directly.'}
                  {status === 'idle' && 'Send the message →'}
                </motion.button>
              </form>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="h-full">
            <div className="glass p-8 sm:p-10 relative h-full flex flex-col">
              <h3 className="text-xl font-semibold mb-6 text-white/80">Or reach me directly.</h3>
              <div className="space-y-4 mb-8">
                <a href="mailto:achacosonarvin@gmail.com" className="flex items-center gap-3 text-white/80 hover:text-neon-cyan transition group">
                  <span className="font-mono text-xs text-white/40 w-20">EMAIL</span>
                  <span className="group-hover:translate-x-1 transition">achacosonarvin@gmail.com</span>
                </a>
                <a href="tel:+639760769506" className="flex items-center gap-3 text-white/80 hover:text-neon-cyan transition group">
                  <span className="font-mono text-xs text-white/40 w-20">PHONE</span>
                  <span className="group-hover:translate-x-1 transition">+63 976 076 9506</span>
                </a>
                <a href="https://github.com/DevNarvs" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/80 hover:text-neon-cyan transition group">
                  <span className="font-mono text-xs text-white/40 w-20">GITHUB</span>
                  <span className="group-hover:translate-x-1 transition">github.com/DevNarvs</span>
                </a>
              </div>

              <div className="space-y-3 mt-auto">
                <a
                  href="/Narvin-Achacoso-Resume.docx"
                  download
                  className="block text-center w-full glass py-3 text-sm font-mono tracking-widest hover:bg-white/10 transition"
                >
                  ↓ DOWNLOAD RESUME
                </a>
                <button
                  onClick={onReplay}
                  className="block text-center w-full glass py-3 text-sm font-mono tracking-widest text-neon-cyan hover:bg-white/10 transition"
                >
                  ↻ REPLAY THE STORY
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.6}>
        <p className="mt-16 font-mono text-xs tracking-widest text-white/30 text-center">
          ── END OF EPISODE 1 · NARVIN F. ACHACOSO ──
        </p>
      </Reveal>
    </ChapterShell>
  )
}
