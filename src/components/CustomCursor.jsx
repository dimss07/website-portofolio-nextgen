import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { isTouch } from '../utils/device.js'

// Kursor kustom: titik bercahaya + cincin luar. Cincin membesar & tertarik ke elemen interaktif.
// Tambahkan data-cursor="TEKS" pada elemen untuk menampilkan label di dalam cincin.
export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)
  const [enabled] = useState(() => !isTouch())

  useEffect(() => {
    if (!enabled) return undefined
    document.body.classList.add('has-cursor')
    const both = [dot.current, ring.current]
    gsap.set(both, { xPercent: -50, yPercent: -50 })

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.15, ease: 'power3.out' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.15, ease: 'power3.out' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3.out' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3.out' })

    let hovered = null
    let shown = false

    const move = (e) => {
      if (!shown) {
        shown = true
        gsap.set(both, { x: e.clientX, y: e.clientY })
        gsap.to(both, { opacity: 1, duration: 0.4 })
      }
      dx(e.clientX)
      dy(e.clientY)
      let tx = e.clientX
      let ty = e.clientY
      // Efek magnetic: cincin tertarik ke tengah elemen magnetic
      if (hovered?.hasAttribute('data-magnetic')) {
        const r = hovered.getBoundingClientRect()
        tx += (r.left + r.width / 2 - tx) * 0.3
        ty += (r.top + r.height / 2 - ty) * 0.3
      }
      rx(tx)
      ry(ty)
    }

    const over = (e) => {
      const el = e.target instanceof Element ? e.target.closest('a,button,input,textarea,[data-cursor]') : null
      if (el === hovered) return
      hovered = el
      const text = el?.dataset?.cursor || ''
      label.current.textContent = text
      const size = el ? (text ? 84 : 64) : 38
      gsap.to(ring.current, {
        width: size, height: size,
        backgroundColor: el ? 'rgba(34,211,238,0.12)' : 'rgba(34,211,238,0)',
        borderColor: el ? 'rgba(34,211,238,0.9)' : 'rgba(255,255,255,0.45)',
        duration: 0.6, ease: 'expo.out', overwrite: 'auto',
      })
      gsap.to(dot.current, { scale: el ? 0.4 : 1, duration: 0.4, ease: 'expo.out' })
    }

    const down = () => gsap.to(ring.current, { scale: 0.85, duration: 0.25, ease: 'power3.out' })
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.6, ease: 'expo.out' })
    const hide = () => gsap.to(both, { opacity: 0, duration: 0.3 })
    const show = () => shown && gsap.to(both, { opacity: 1, duration: 0.3 })

    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerdown', down)
    document.addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', hide)
    document.documentElement.addEventListener('mouseenter', show)

    return () => {
      document.body.classList.remove('has-cursor')
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', hide)
      document.documentElement.removeEventListener('mouseenter', show)
      gsap.killTweensOf(both)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className="cur cur--ring" aria-hidden="true">
        <span ref={label} className="cur__label mono" />
      </div>
      <div ref={dot} className="cur cur--dot" aria-hidden="true" />
    </>
  )
}
