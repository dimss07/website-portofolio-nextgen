import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import ProjectPreview from './ProjectPreview.jsx'
import MagneticButton from './MagneticButton.jsx'
import { projects } from '../data/projects.js'
import { amp } from '../config.js'
import { prefersReducedMotion } from '../utils/device.js'

// Overlay detail fullscreen. Dibuka dengan clip-path melingkar dari titik klik.
export default function ProjectDetail({ index, origin, onClose, onNavigate }) {
  const root = useRef(null)
  const content = useRef(null)
  const closing = useRef(false)
  const first = useRef(true)
  const project = projects[index]
  const reduced = prefersReducedMotion()

  // Animasi buka
  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden'
    const o = origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let tween
    if (!reduced) {
      const radius = Math.hypot(window.innerWidth, window.innerHeight)
      tween = gsap.fromTo(
        root.current,
        { clipPath: `circle(0px at ${o.x}px ${o.y}px)` },
        { clipPath: `circle(${radius}px at ${o.x}px ${o.y}px)`, duration: 1.3, ease: 'expo.inOut' },
      )
    }
    return () => {
      tween?.kill()
      document.body.style.overflow = ''
    }
  }, [origin, reduced])

  // Animasi isi setiap kali project berganti
  useEffect(() => {
    if (reduced) return undefined
    const items = content.current.querySelectorAll('[data-d]')
    const tween = gsap.fromTo(
      items,
      { y: amp(50), opacity: 0, filter: 'blur(8px)', x: 0 },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power4.out', stagger: 0.07, delay: first.current ? 0.6 : 0 },
    )
    first.current = false
    return () => tween.kill()
  }, [index, reduced])

  const close = () => {
    if (closing.current) return
    closing.current = true
    if (reduced) { onClose(); return }
    gsap.to(root.current, {
      clipPath: `circle(0px at ${window.innerWidth / 2}px ${window.innerHeight / 2}px)`,
      duration: 0.9, ease: 'expo.inOut', onComplete: onClose,
    })
  }

  const go = (dir) => {
    if (closing.current) return
    if (reduced) { onNavigate(dir); return }
    gsap.to(content.current.querySelectorAll('[data-d]'), {
      opacity: 0, x: -dir * 60, filter: 'blur(10px)', duration: 0.5, ease: 'power3.in', stagger: 0.03,
      onComplete: () => onNavigate(dir),
    })
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return createPortal(
    <div className="detail" ref={root} role="dialog" aria-modal="true" aria-label={project.title} style={{ '--a1': project.accent[0], '--a2': project.accent[1] }}>
      <div className="detail__bg" />
      <button type="button" className="detail__close mono" onClick={close} data-cursor="CLOSE">CLOSE ✕</button>

      <div className="detail__scroll">
        <div className="detail__grid" ref={content}>
          <div className="detail__text">
            <span className="detail__num" data-d>{project.id}</span>
            <h3 className="detail__title" data-d>{project.title}</h3>
            <p className="detail__sub mono" data-d>{project.subtitle}</p>
            <p className="detail__long" data-d>{project.long}</p>
            <ul className="detail__features" data-d>
              {project.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <ul className="tags" data-d>
              {project.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="detail__actions" data-d>
              <MagneticButton href={project.link} target="_blank" rel="noreferrer">LIVE DEMO ↗</MagneticButton>
              <MagneticButton variant="ghost" href={project.repo} target="_blank" rel="noreferrer">SOURCE CODE</MagneticButton>
            </div>
          </div>
          <div className="detail__visual" data-d>
            <ProjectPreview project={project} large />
          </div>
        </div>
      </div>

      <nav className="detail__nav mono" aria-label="Project navigation">
        <button type="button" onClick={() => go(-1)}>← PREV</button>
        <span>{project.id} / {String(projects.length).padStart(2, '0')}</span>
        <button type="button" onClick={() => go(1)}>NEXT →</button>
      </nav>
    </div>,
    document.body,
  )
}
