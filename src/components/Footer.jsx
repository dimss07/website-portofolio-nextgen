import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../data/profile.js'
import { prefersReducedMotion } from '../utils/device.js'

// Logo orbit kecil di footer: berputar terus, dan berakselerasi saat di-hover.
export default function Footer() {
  const orb = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const spin = gsap.to('.orb__ring--a', { rotation: 360, duration: 14, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      gsap.to('.orb__ring--b', { rotation: -360, duration: 9, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      gsap.to('.orb__core', { scale: 1.25, duration: 1.8, ease: 'power1.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 50%' })
      const fast = () => gsap.to(spin, { timeScale: 8, duration: 0.8, ease: 'power3.out' })
      const slow = () => gsap.to(spin, { timeScale: 1, duration: 1.2, ease: 'expo.out' })
      orb.current.addEventListener('pointerenter', fast)
      orb.current.addEventListener('pointerleave', slow)
    }, orb)
    return () => ctx.revert()
  }, [])

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="mono">© {profile.year} Powered By {profile.name}</p>
        <svg ref={orb} className="orb" viewBox="0 0 64 64" role="img" aria-label="Animated logo">
          <ellipse className="orb__ring--a" cx="32" cy="32" rx="28" ry="10" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
          <ellipse className="orb__ring--b" cx="32" cy="32" rx="10" ry="28" fill="none" stroke="#a855f7" strokeWidth="1.5" />
          <circle className="orb__core" cx="32" cy="32" r="5" fill="#ffffff" />
        </svg>
        <p className="mono footer__stack">BUILT WITH AI AND <br />REACT • THREE.JS • GSAP</p>
      </div>
    </footer>
  )
}
