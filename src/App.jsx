import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Works from './pages/Works'

export default function App() {
  const location = useLocation()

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
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
