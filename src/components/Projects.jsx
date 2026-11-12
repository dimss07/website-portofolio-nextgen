import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SectionHead from './SectionHead.jsx'
import ProjectPreview from './ProjectPreview.jsx'
import ProjectDetail from './ProjectDetail.jsx'
import MagneticButton from './MagneticButton.jsx'
import { projects } from '../data/projects.js'
import { applyTilt } from '../animations/magnetic.js'
import { amp } from '../config.js'
import { prefersReducedMotion, useTier } from '../utils/device.js'
import { useInView } from '../utils/hooks.js'

const N = projects.length
// Selisih posisi terpendek pada carousel melingkar
const wrap = (off) => (off > N / 2 ? off - N : off < -N / 2 ? off + N : off)

// 3D PROJECT GALLERY: panel melayang pada ruang 3D (coverflow). Klik panel samping untuk pindah,
// klik panel tengah untuk membuka detail. Mendukung keyboard (← →) dan swipe.
export default function Projects() {
  const [active, setActive] = useState(0)
  const [detail, setDetail] = useState(null) // { index, origin }
  const tier = useTier()
  const section = useRef(null)
  const stage = useRef(null)
  const cards = useRef([])
  const tilts = useRef([])
  const layers = useRef([])
  const drag = useRef({ x: 0, moved: false })
  const initialized = useRef(false)
  const [inView] = useInView(section, '0px')

  // Atur posisi semua panel di ruang 3D (kamera bergerak dengan menggeser panel)
  const arrange = useCallback((index, instant) => {
    const mobile = tier === 'mobile'
    cards.current.forEach((el, i) => {
      if (!el) return
      const off = wrap(i - index)
      const abs = Math.abs(off)
      gsap.to(el, {
        xPercent: -50 + off * (mobile ? 104 : 80),
        z: -abs * amp(280),
        rotationY: -off * amp(mobile ? 16 : 30),
        scale: 1 - abs * 0.14,
        opacity: abs === 0 ? 1 : abs === 1 ? (mobile ? 0.25 : 0.5) : 0,
        filter: `blur(${abs * 5}px)`,
        duration: instant || prefersReducedMotion() ? 0 : 1.3,
        ease: 'expo.out',
        overwrite: 'auto',
      })
      el.style.pointerEvents = abs <= 1 ? 'auto' : 'none'
      el.style.zIndex = String(10 - abs)
    })
  }, [tier])

  useLayoutEffect(() => {
    arrange(active, !initialized.current)
    initialized.current = true
  }, [active, arrange])

  const go = (next) => {
    const n = (next + N) % N
    if (n === active) return
    const dir = wrap(n - active) > 0 ? 1 : -1
    if (!prefersReducedMotion()) {
      // "Camera movement": seluruh stage berayun & mundur sebentar saat berpindah
      gsap.fromTo(stage.current, { rotationY: dir * amp(5), z: -amp(120) }, { rotationY: 0, z: 0, duration: 1.6, ease: 'expo.out' })
    }
    setActive(n)
  }

  // Tilt + parallax preview saat hover
  useEffect(() => {
    const cleanups = tilts.current.map((el, i) => applyTilt(el, { max: 7, layer: layers.current[i], depth: 16 }))
    return () => cleanups.forEach((c) => c())
  }, [])

  // Keyboard hanya aktif saat section terlihat dan detail tertutup
  useEffect(() => {
    if (!inView || detail) return undefined
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(active + 1)
      if (e.key === 'ArrowLeft') go(active - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const openDetail = (index, e) => setDetail({ index, origin: { x: e.clientX, y: e.clientY } })

  const navigateDetail = (dir) => {
    const index = (detail.index + dir + N) % N
    setDetail((d) => ({ ...d, index }))
    setActive(index)
  }

  // Swipe untuk perangkat touch / drag mouse
  const onPointerDown = (e) => { drag.current = { x: e.clientX, moved: false } }
  const onPointerUp = (e) => {
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 60) {
      drag.current.moved = true
      go(active + (dx < 0 ? 1 : -1))
    }
  }

  return (
    <section id="projects" className="section projects" data-transition ref={section}>
      <div className="section__inner">
        <SectionHead index="02" label="PROJECTS" title={'PROJECT\nGALLERY'} />

        <div className="projects__viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div className="projects__stage" ref={stage}>
            {projects.map((p, i) => (
              <article
                key={p.id}
                ref={(el) => { cards.current[i] = el }}
                className="pcard"
                style={{ '--a1': p.accent[0], '--a2': p.accent[1] }}
                data-cursor={i === active ? 'VIEW' : 'SELECT'}
                onClick={(e) => {
                  if (drag.current.moved) { drag.current.moved = false; return }
                  if (i === active) openDetail(i, e)
                  else go(i)
                }}
              >
                <div className="pcard__tilt" ref={(el) => { tilts.current[i] = el }}>
                  <div className="pcard__glow" />
                  <header className="pcard__top">
                    <span className="pcard__num">{p.id}</span>
                    <span className="pcard__cat mono">PROJECT</span>
                  </header>
                  <div className="pcard__preview">
                    <div className="pcard__layer" ref={(el) => { layers.current[i] = el }}>
                      <ProjectPreview project={p} />
                    </div>
                  </div>
                  <div className="pcard__info">
                    <h3>{p.title}</h3>
                    <p className="pcard__sub mono">{p.subtitle}</p>
                    <p className="pcard__desc">{p.description}</p>
                    <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                    <MagneticButton
                      as="button"
                      type="button"
                      variant="ghost"
                      onClick={(e) => { e.stopPropagation(); openDetail(i, e) }}
                    >
                      LIHAT PROJEK
                    </MagneticButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="projects__controls mono">
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous project">←</button>
          <span>{projects[active].id} / {String(N).padStart(2, '0')}</span>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next project">→</button>
        </div>
      </div>

      {detail && (
        <ProjectDetail
          index={detail.index}
          origin={detail.origin}
          onClose={() => setDetail(null)}
          onNavigate={navigateDetail}
        />
      )}
    </section>
  )
}
