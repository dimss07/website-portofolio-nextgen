import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { settings } from '../config.js'
import { prefersReducedMotion } from '../utils/device.js'

const BLOCKS = 16
const STATUS = ['LOADING GEOMETRY', 'COMPILING SHADERS', 'LINKING NODES', 'SYSTEM READY']

// waitFor: Promise (mis. chunk 3D) yang harus selesai sebelum layar dibuka.
// onReady: dipanggil saat layar mulai terbuka (hero intro dimulai). onGone: setelah layar hilang.
export default function LoadingScreen({ waitFor, onReady, onGone }) {
  const root = useRef(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const reduced = prefersReducedMotion()
    const counter = { p: 0 }
    let alive = true
    let exit

    const progress = gsap.timeline()
    progress.to(counter, {
      p: 100,
      duration: reduced ? 0.4 : settings.loadingDuration,
      ease: 'power2.inOut',
      onUpdate: () => setPct(Math.round(counter.p)),
    })

    const progressDone = new Promise((resolve) => progress.eventCallback('onComplete', resolve))
    const gate = Promise.race([
      Promise.resolve(waitFor).catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 8000)),
    ])

    Promise.all([progressDone, gate]).then(() => {
      if (!alive) return
      const el = root.current
      exit = gsap.timeline()
      exit
        .to(el.querySelector('.loader__welcome'), { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to(el.querySelector('.loader__core'), { scale: 1.6, opacity: 0, duration: 1, ease: 'expo.in' }, '+=0.3')
        .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' }, '-=0.5')
        .add(() => {
          document.body.style.overflow = ''
          onReady()
        }, '-=0.8')
        .add(() => onGone())
    })

    return () => {
      alive = false
      progress.kill()
      exit?.kill()
      document.body.style.overflow = ''
    }
  }, [waitFor, onReady, onGone])

  const filled = Math.round((pct / 100) * BLOCKS)
  const bar = '█'.repeat(filled) + '░'.repeat(BLOCKS - filled)
  const status = STATUS[Math.min(STATUS.length - 1, Math.floor(pct / 26))]

  return (
    <div className="loader" ref={root} role="status" aria-live="polite">
      <div className="loader__core" aria-hidden="true">
        <i /><i /><i />
      </div>
      <p className="loader__title mono">LOADING BOSS TUNGGU DULU...</p>
      <p className="loader__bar mono">[{bar}] {pct}%</p>
      <p className="loader__status mono">{status}</p>
      <p className="loader__welcome">WELCOME TO MY PORTOFOLIO WEBSITE</p>
    </div>
  )
}
