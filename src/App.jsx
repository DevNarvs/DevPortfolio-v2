import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Landing from './chapters/Landing.jsx'
import QuickView from './quickview/QuickView.jsx'
import ChapterBeginning from './chapters/ChapterBeginning.jsx'
import ChapterDiscovery from './chapters/ChapterDiscovery.jsx'
import ChapterChoice from './chapters/ChapterChoice.jsx'
import PathFrontend from './chapters/PathFrontend.jsx'
import PathBackend from './chapters/PathBackend.jsx'
import ChapterExperience from './chapters/ChapterExperience.jsx'
import ChapterBuilder from './chapters/ChapterBuilder.jsx'
import ChapterFuture from './chapters/ChapterFuture.jsx'
import FrameSequence from './components/FrameSequence.jsx'
import ProgressRail from './components/ProgressRail.jsx'
import ChapterNav from './components/ChapterNav.jsx'
import BreathingOrbs from './components/BreathingOrbs.jsx'
import GrainOverlay from './components/GrainOverlay.jsx'
import ChapterCounter from './components/ChapterCounter.jsx'
import FloatingTechBackdrop from './components/FloatingTechBackdrop.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import KonamiToast from './components/KonamiToast.jsx'
import useKeyboardNav from './hooks/useKeyboardNav.js'

export default function App() {
  const [path, setPath] = useState(null)
  const [started, setStarted] = useState(false)
  const [mode, setMode] = useState('cinematic') // 'cinematic' | 'quickview'

  useKeyboardNav()

  const handleReplay = () => {
    setPath(null)
    setStarted(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleQuickView = () => {
    setMode('quickview')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleStoryMode = () => {
    setMode('cinematic')
    setStarted(false)
    setPath(null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="relative">
      <LoadingScreen />
      <div className="fixed inset-0 bg-gradient-to-b from-ink via-ink2 to-ink pointer-events-none" style={{ zIndex: -3 }} />
      <div className="fixed inset-0 starfield opacity-30 pointer-events-none" style={{ zIndex: -2 }} />
      <BreathingOrbs />
      <GrainOverlay />
      {started && <FloatingTechBackdrop />}

      <AnimatePresence mode="wait">
        {mode === 'quickview' ? (
          <QuickView key="quickview" onStoryMode={handleStoryMode} />
        ) : !started ? (
          <Landing key="landing" onStart={() => setStarted(true)} onQuickView={handleQuickView} />
        ) : (
          <main key="story" className="relative">
            <ProgressRail />
            <ChapterNav />
            <ChapterCounter />
            <ScrollToTop />
            <FrameSequence />
            <ChapterBeginning />
            <ChapterDiscovery />
            <ChapterChoice path={path} setPath={setPath} />
            {path === 'frontend' && <PathFrontend />}
            {path === 'backend' && <PathBackend />}
            {path && <ChapterExperience />}
            {path && <ChapterBuilder />}
            {path && <ChapterFuture onReplay={handleReplay} />}
          </main>
        )}
      </AnimatePresence>

      <KonamiToast />
    </div>
  )
}
