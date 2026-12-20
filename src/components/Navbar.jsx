import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile } from '../data/profile.js'
import { travelTo } from '../animations/scrollAnimations.js'
import { prefersReducedMotion } from '../utils/device.js'

const LINKS = [
  ['HOME', '#home'],
  ['ABOUT', '#about'],
  ['PROJECTS', '#projects'],
  ['SKILLS', '#skills'],
  ['LOVE', '#love'],
  ['CONTACT', '#contact'],
]

export default function Navbar({ ready }) {
  const nav = useRef(null)
  const pill = useRef(null)
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)

  // Navbar mengecil & lebih solid saat di-scroll (ScrollTrigger scrub)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.to(pill.current, {
        maxWidth: 720, paddingTop: 8, paddingBottom: 8,
        backgroundColor: 'rgba(6,8,20,0.9)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.55)',
        ease: 'none',
        scrollTrigger: { start: 0, end: 240, scrub: 0.4 },
      })
    }, nav)
    return () => ctx.revert()
  }, [])

  // Animasi masuk setelah loading selesai
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return undefined
    const tween = gsap.fromTo(nav.current, { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: 0.5 })
    return () => tween.kill()
  }, [ready])

  // Tandai menu aktif sesuai section yang terlihat
  useEffect(() => {
    const sections = LINKS.map(([, href]) => document.querySelector(href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    travelTo(href)
  }

  return (
    <header className="nav" ref={nav} style={{ opacity: prefersReducedMotion() ? 1 : 0 }}>
      <div className="nav__pill glass" ref={pill}>
        <a href="#home" className="logo mono" onClick={(e) => go(e, '#home')} aria-label="Home">
          &lt; {profile.logo} / &gt;
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? 'is-active' : ''} onClick={(e) => go(e, href)}>
              {label}
            </a>
          ))}
        </nav>
        <button type="button" className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}
