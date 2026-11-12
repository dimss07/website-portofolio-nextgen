import { lazy, Suspense, useRef } from 'react'
import SectionHead from './SectionHead.jsx'
import CanvasGuard from './CanvasGuard.jsx'
import { skills } from '../data/profile.js'
import { useInView } from '../utils/hooks.js'

const SkillConstellation = lazy(() => import('./3d/SkillConstellation.jsx'))

export default function Skills() {
  const box = useRef(null)
  const [active, seen] = useInView(box, '150px')

  const chips = (
    <ul className="chips">
      {skills.map((s) => <li key={s}>{s}</li>)}
    </ul>
  )

  return (
    <section id="skills" className="section skills" data-transition>
      <div className="section__inner">
        <SectionHead index="03" label="SKILLS" title={'SKILL\nYANG SAYA PELAJARI'} />
        <p className="skills__hint mono" data-reveal="up">ARAHKAN KURSOR KE GAMBAR UNTUK MENAMPILKAN DETAIL</p>

        <div className="constellation" ref={box} data-reveal="up">
          <CanvasGuard fallback={chips}>
            {seen && (
              <Suspense fallback={<div className="canvas-loading mono">LOADING...</div>}>
                <SkillConstellation active={active} />
              </Suspense>
            )}
          </CanvasGuard>
          <ul className="sr-only">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
