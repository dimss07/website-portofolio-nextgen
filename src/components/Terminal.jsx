import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SectionHead from './SectionHead.jsx'
import { profile, skills } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { prefersReducedMotion } from '../utils/device.js'
import { useInView } from '../utils/hooks.js'
import { love } from '../data/love.js'

const COMMANDS = ['whoami', 'skills', 'projects', 'contact', 'love', ]
const strip = (url) => url.replace(/^mailto:/, '').replace(/^https?:\/\//, '')

// Output setiap command (array baris)
function getOutput(cmd) {
  switch (cmd) {
    case 'whoami':
      return [profile.role, 'Informatics Student', profile.location]
    case 'skills':
      return skills.map((s, i) => `[${String(i + 1).padStart(2, '0')}] ${s}`)
    case 'projects':
      return projects.map((p) => `${p.id}  ${p.title.padEnd(22)} ${p.subtitle}`)
    case 'contact':
      return Object.entries(profile.links).map(([k, v]) => `${k.padEnd(10)} ${strip(v)}`)
    case 'love':
      return [love.label, love.name, love.url, love.since]
    case 'help':
      return ['available commands:', ...COMMANDS.map((c) => `  ${c}`)]
    default:
      return [`command not found: ${cmd}`, "type 'help' to list commands"]
  }
}

export default function Terminal() {
  const box = useRef(null)
  const tween = useRef(null)
  const [cmd, setCmd] = useState('whoami')
  const [typed, setTyped] = useState('')
  const [input, setInput] = useState('')
  const [, seen] = useInView(box, '0px')

  // Efek mengetik: GSAP menganimasikan jumlah karakter yang tampil
  const run = useCallback((command) => {
    const text = getOutput(command).join('\n')
    tween.current?.kill()
    setCmd(command)
    if (prefersReducedMotion()) { setTyped(text); return }
    setTyped('')
    const counter = { n: 0 }
    tween.current = gsap.to(counter, {
      n: text.length,
      duration: Math.min(2.4, text.length * 0.02),
      ease: 'none',
      onUpdate: () => setTyped(text.slice(0, Math.round(counter.n))),
    })
  }, [])

  // Jalankan "whoami" pertama kali saat terminal terlihat
  useEffect(() => {
    if (seen) run('whoami')
    return () => tween.current?.kill()
  }, [seen, run])

  const submit = (e) => {
    e.preventDefault()
    const value = input.trim().toLowerCase()
    if (value) run(value)
    setInput('')
  }

  return (
    <section id="terminal" className="section terminal" data-transition>
      <div className="section__inner">
        <SectionHead index="05" label="TERMINAL" title={'ACCESS\nTHE SYSTEM'} />

        <div className="term glass" ref={box} data-reveal="up">
          <div className="term__bar mono">
            <span className="term__dots" aria-hidden="true"><i /><i /><i /></span>
            <span>DIMSS07 PORTOFOLIO WEB</span>
          </div>

          <div className="term__cmds" role="group" aria-label="Commands">
            {COMMANDS.map((c) => (
              <button key={c} type="button" className={`term__cmd mono ${cmd === c ? 'is-active' : ''}`} onClick={() => run(c)}>
                {c}
              </button>
            ))}
          </div>

          <pre className="term__out mono" aria-live="polite">
            <span className="term__prompt">C++ PROGRAM {cmd}</span>
            {'\n\n'}
            {typed}
            <span className="term__caret" aria-hidden="true" />
          </pre>

          <form className="term__form mono" onSubmit={submit}>
            <label htmlFor="term-input">print ("hello, world!")</label>
            <input
              id="term-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type a command..."
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </section>
  )
}
