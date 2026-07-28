import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { useEffect, useLayoutEffect, useState } from 'react'
import Navbar from './components/Navbar'
import IntroScreen from './components/IntroScreen'
import Home from './pages/Home'
import Works from './pages/Works'
import About from './pages/About'

export default function App() {
  const location = useLocation()
  const prefersReducedMotion = useReducedMotion()
  const [showIntro, setShowIntro] = useState(true)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowIntro(false)
      return undefined
    }

    const timeout = window.setTimeout(() => setShowIntro(false), 1500)
    return () => window.clearTimeout(timeout)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!showIntro) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showIntro])

  return (
    <>
      <div className="grain-overlay" />
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: 0,
          opacity: 0.3,
          pointerEvents: 'none',
        }}
      >
        <source src="/videos/background.mp4" type="video/mp4" />
      </video>
      <AnimatePresence>
        {showIntro && <IntroScreen key="intro-screen" />}
      </AnimatePresence>
      {!showIntro && (
        <>
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/works" element={<Works />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </AnimatePresence>
        </>
      )}
    </>
  )
}
