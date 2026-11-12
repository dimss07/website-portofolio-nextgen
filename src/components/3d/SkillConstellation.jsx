import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { skills } from '../../data/profile.js'
import { sceneState } from '../../animations/sceneState.js'
import { amp } from '../../config.js'
import { isTouch } from '../../utils/device.js'

const COLORS = ['#22d3ee', '#2f6bff', '#a855f7', '#ffffff']
const WHITE = new THREE.Color('#ffffff')

// Sebar titik rata di bola (fibonacci sphere)
function buildLayout(n, radius) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    return new THREE.Vector3(Math.cos(golden * i) * r * radius, y * radius * 0.8, Math.sin(golden * i) * r * radius)
  })
}

// Hubungkan tiap node ke 2 tetangga terdekatnya
function buildEdges(points) {
  const seen = new Set()
  const edges = []
  points.forEach((p, i) => {
    points
      .map((q, j) => ({ j, d: p.distanceTo(q) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`
        if (!seen.has(key)) {
          seen.add(key)
          edges.push([i, j])
        }
      })
  })
  return edges
}

function Constellation() {
  const group = useRef()
  const lineGeo = useRef()
  const nodes = useRef([])
  const cores = useRef([])
  const glows = useRef([])
  const labels = useRef([])
  const { camera, pointer, size } = useThree()
  const touch = useMemo(() => isTouch(), [])

  const base = useMemo(() => buildLayout(skills.length, 3.1), [])
  const edges = useMemo(() => buildEdges(base), [base])
  const current = useMemo(() => base.map((v) => v.clone()), [base])
  const prox = useRef(new Float32Array(skills.length))
  const tmp = useMemo(() => new THREE.Vector3(), [])
  const lineData = useMemo(
    () => ({ pos: new Float32Array(edges.length * 6), col: new Float32Array(edges.length * 6) }),
    [edges],
  )
  const nodeColors = useMemo(() => skills.map((_, i) => new THREE.Color(COLORS[i % COLORS.length])), [])
  const dim = useMemo(() => new THREE.Color('#2a3a7a'), [])
  const hot = useMemo(() => new THREE.Color('#67e8f9'), [])
  const mix = useMemo(() => new THREE.Color(), [])

  // Pada layar sempit, mundurkan kamera agar seluruh konstelasi terlihat
  useEffect(() => {
    const aspect = size.width / size.height
    camera.position.z = aspect < 1 ? 9 + (1 - aspect) * 7 : 9
    camera.updateProjectionMatrix()
  }, [camera, size])

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime * sceneState.motion
    const aspect = size.width / size.height
    const idle = pointer.x === 0 && pointer.y === 0
    const g = group.current

    g.rotation.y = t * 0.08 + pointer.x * amp(0.25)
    g.rotation.x = -pointer.y * amp(0.15)
    g.updateMatrixWorld()

    skills.forEach((_, i) => {
      const b = base[i]
      const c = current[i]
      // Node bergerak perlahan di sekitar posisi dasarnya
      c.set(b.x + Math.sin(t * 0.5 + i * 1.7) * 0.25, b.y + Math.cos(t * 0.4 + i * 2.3) * 0.25, b.z + Math.sin(t * 0.45 + i) * 0.25)
      nodes.current[i].position.copy(c)

      // Jarak kursor ke node di ruang layar -> kedekatan 0..1
      tmp.copy(c).applyMatrix4(g.matrixWorld).project(camera)
      const d = Math.hypot((tmp.x - pointer.x) * aspect, tmp.y - pointer.y)
      const target = idle ? 0 : THREE.MathUtils.smoothstep(0.38 - d, 0, 0.38)
      prox.current[i] += (target - prox.current[i]) * Math.min(1, dt * 8)
      const p = prox.current[i]

      nodes.current[i].scale.setScalar(1 + p * 1.1)
      cores.current[i].color.copy(nodeColors[i]).lerp(WHITE, p * 0.6)
      glows.current[i].opacity = 0.12 + p * 0.5
      if (labels.current[i]) labels.current[i].style.opacity = String(Math.max(p, touch ? 0.55 : 0))
    })

    // Garis koneksi bereaksi: makin terang jika salah satu ujungnya didekati
    edges.forEach(([a, b], k) => {
      current[a].toArray(lineData.pos, k * 6)
      current[b].toArray(lineData.pos, k * 6 + 3)
      const heat = Math.max(prox.current[a], prox.current[b])
      mix.copy(dim).lerp(hot, heat)
      const f = 0.5 + heat * 1.2
      lineData.col.set([mix.r * f, mix.g * f, mix.b * f, mix.r * f, mix.g * f, mix.b * f], k * 6)
    })
    lineGeo.current.attributes.position.needsUpdate = true
    lineGeo.current.attributes.color.needsUpdate = true
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[4.4, 2]} />
        <meshBasicMaterial wireframe color="#1e3a8a" transparent opacity={0.08} />
      </mesh>

      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={lineGeo}>
          <bufferAttribute attach="attributes-position" args={[lineData.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineData.col, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>

      {skills.map((name, i) => (
        <group key={name} ref={(el) => { nodes.current[i] = el }}>
          <mesh>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.22, 1]} />
            <meshBasicMaterial ref={(el) => { cores.current[i] = el }} wireframe color={COLORS[i % COLORS.length]} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.5, 24, 24]} />
            <meshBasicMaterial ref={(el) => { glows.current[i] = el }} color={COLORS[i % COLORS.length]} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <Html center position={[0, -0.6, 0]} distanceFactor={9} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
            <div ref={(el) => { labels.current[i] = el }} className="skill-label" style={{ opacity: 0 }}>{name}</div>
          </Html>
        </group>
      ))}
    </group>
  )
}

export default function SkillConstellation({ active = true }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 50 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true }}
    >
      <Constellation />
    </Canvas>
  )
}
