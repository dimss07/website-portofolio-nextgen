import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoadingScreen from './components/LoadingScreen.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import CanvasGuard from './components/CanvasGuard.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import Terminal from './components/Terminal.jsx'
import Love from './components/Love.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { setupPageAnimations } from './animations/scrollAnimations.js'
import { hasWebGL } from './utils/device.js'

// Scene 3D di-load lazy. Promise-nya dibagikan ke loading screen agar layar baru
// terbuka setelah scene benar-benar siap (tidak ada "pop-in").
const scenePromise = hasWebGL() ? import('./components/Scene3D.jsx') : Promise.resolve(null)
scenePromise.catch(() => {})
const Scene3D = lazy(() => scenePromise)

export default function App() {
  const [ready, setReady] = useState(false)
  const [showLoader, setShowLoader] = useState(true)
  const main = useRef(null)

  const onReady = useCallback(() => setReady(true), [])
  const onGone = useCallback(() => setShowLoader(false), [])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    // Dipanggil setelah semua child membuat ScrollTrigger-nya (pin Journey lebih dulu)
    const cleanup = setupPageAnimations(main.current)
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      cleanup()
    }
  }, [])

  // Hitung ulang posisi trigger begitu loading selesai
  useEffect(() => {
    if (ready) ScrollTrigger.refresh()
  }, [ready])

  return (
    <>
      {showLoader && <LoadingScreen waitFor={scenePromise} onReady={onReady} onGone={onGone} />}
      <CustomCursor />
      <div id="warp" className="warp" aria-hidden="true" />
      <div className="fx fx--noise" aria-hidden="true" />
      <div className="fx fx--scan" aria-hidden="true" />

      <CanvasGuard fallback={<div className="scene scene--fallback" aria-hidden="true" />}>
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </CanvasGuard>

      <Navbar ready={ready} />
      <main ref={main}>
        <Hero ready={ready} />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Terminal />
        <Love />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
