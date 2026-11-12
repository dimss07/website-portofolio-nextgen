import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SectionHead from './SectionHead.jsx'
import CanvasGuard from './CanvasGuard.jsx'
import { profile } from '../data/profile.js'
import { applyTilt } from '../animations/magnetic.js'
import { useInView } from '../utils/hooks.js'
import { amp } from '../config.js'
import { prefersReducedMotion } from '../utils/device.js'

const MiniObject = lazy(() => import('./3d/MiniObject.jsx'))

const FIELDS = [
  ['NAME', profile.name],
  ['ROLE', profile.role],
  ['LOCATION', profile.location],
  ['FOCUS', profile.focus],
  ['STATUS', profile.status],
]

// Konsep "IDENTITY CARD": kartu ID holografik dengan objek 3D mini yang berputar.
export default function About() {
  const root = useRef(null)
  const wrap = useRef(null)
  const orb = useRef(null)
  const [orbActive, orbSeen] = useInView(orb)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 60%' } })
        .from('.idcard', { clipPath: 'inset(0 100% 0 0)', duration: 1.5, ease: 'expo.out' })
        .from('.idcard__photo', { scale: 1.25, opacity: 0, duration: 1.5, ease: 'expo.out' }, '-=1.2')
        .from('.field', { x: amp(-40), opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out' }, '-=1')
        .from('.idcard__orb', { scale: 0, opacity: 0, duration: 1.6, ease: 'expo.out' }, '-=0.9')
        .from('.about__bio', { y: amp(60), opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=1.1')
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => applyTilt(wrap.current, { max: 5 }), [])

  return (
    <section id="about" className="section about" data-transition ref={root}>
      <div className="about__ghost" data-parallax="0.18" aria-hidden="true">IDENTITY</div>
      <div className="section__inner">
        <SectionHead index="01" label="ABOUT" title={'IDENTITAS\nSAYA'} />

        <div className="idcard-wrap" ref={wrap}>
          <div className="idcard glass">
            <div className="idcard__head mono">
              <span>DIGITAL ID</span>
              <span>SYS-{profile.year}-001</span>
            </div>
            <div className="idcard__body">
              <div className="idcard__photo">
                {profile.photo ? <img src={profile.photo} alt={profile.name} loading="lazy" /> : <span>{profile.initials}</span>}
                <i className="idcard__scan" />
              </div>
              <dl className="idcard__fields">
                {FIELDS.map(([key, value]) => (
                  <div className="field" key={key}>
                    <dt className="mono">{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="idcard__foot mono">
              <span className="idcard__bars" aria-hidden="true" />
              <span>VERIFIED / ACTIVE</span>
            </div>
          </div>

          <div className="idcard__orb" ref={orb} aria-hidden="true">
            <CanvasGuard>
              {orbSeen && (
                <Suspense fallback={null}>
                  <MiniObject active={orbActive} />
                </Suspense>
              )}
            </CanvasGuard>
          </div>
        </div>

        <p className="about__bio glass">{profile.bio}</p>
      </div>
    </section>
  )
}
