import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../../animations/sceneState.js'
import { amp } from '../../config.js'

const RINGS = [
  { r: 2.5, color: '#22d3ee', tilt: [1.2, 0.2, 0], speed: 0.35 },
  { r: 2.9, color: '#a855f7', tilt: [0.4, 1.1, 0.3], speed: -0.25 },
  { r: 3.3, color: '#ffffff', tilt: [-0.8, 0.5, 1.0], speed: 0.18 },
]

// Objek utama hero: inti bercahaya + dua wireframe + tiga cincin + cangkang partikel.
export default function DigitalCore({ sparkles = 260 }) {
  const outer = useRef()
  const wireA = useRef()
  const wireB = useRef()
  const core = useRef()
  const coreMat = useRef()
  const ringRefs = useRef([])
  const { viewport } = useThree()
  const base = THREE.MathUtils.clamp(viewport.width / 9, 0.5, 1)

  // Titik tersebar rata di permukaan bola (fibonacci sphere)
  const sparklePos = useMemo(() => {
    const arr = new Float32Array(sparkles * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < sparkles; i++) {
      const y = 1 - (i / (sparkles - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const R = 2.2 + (i % 5) * 0.12
      arr.set([Math.cos(golden * i) * r * R, y * R, Math.sin(golden * i) * r * R], i * 3)
    }
    return arr
  }, [sparkles])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * sceneState.motion
    const m = sceneState.mouse
    const g = outer.current
    const L = THREE.MathUtils.lerp

    // Menyusut & menjauh saat user scroll keluar dari hero; membesar saat warp
    const hide = THREE.MathUtils.smoothstep(sceneState.scroll, 0, 0.12)
    g.scale.setScalar(L(g.scale.x, base * (1 - hide * 0.75 + sceneState.warp * 0.8), 0.1))

    // Mengikuti mouse secara halus (+ goyangan idle untuk perangkat touch)
    g.rotation.x = L(g.rotation.x, -m.y * amp(0.45) + Math.sin(t * 0.4) * 0.06, 0.05)
    g.rotation.y = L(g.rotation.y, m.x * amp(0.7) + Math.cos(t * 0.3) * 0.08, 0.05)
    g.position.x = L(g.position.x, m.x * amp(0.45), 0.05)
    g.position.y = L(g.position.y, 0.9 + m.y * amp(0.3), 0.05)

    wireA.current.rotation.set(t * 0.08, t * 0.15, 0)
    wireB.current.rotation.set(-t * 0.12, -t * 0.2, t * 0.05)
    core.current.rotation.set(-t * 0.2, -t * 0.3, 0)
    coreMat.current.emissiveIntensity = 1.4 + Math.sin(t * 1.6) * 0.5
    ringRefs.current.forEach((ring, i) => {
      if (ring) ring.rotation.z = t * RINGS[i].speed * 2
    })
  })

  return (
    <group ref={outer} scale={base} position={[0, 0.9, 0]}>
      <mesh ref={wireA}>
        <icosahedronGeometry args={[1.9, 2]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={wireB}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.4} />
      </mesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.75, 3]} />
        <meshStandardMaterial ref={coreMat} color="#0a1233" emissive="#2f6bff" emissiveIntensity={1.5} metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Dua cangkang additive = "soft bloom" tanpa post-processing */}
      <mesh>
        <sphereGeometry args={[1.05, 32, 32]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.1} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
      </mesh>

      {RINGS.map((ring, i) => (
        <group key={ring.color} rotation={ring.tilt}>
          <group ref={(el) => { ringRefs.current[i] = el }}>
            <mesh>
              <torusGeometry args={[ring.r, 0.012, 8, 160]} />
              <meshBasicMaterial color={ring.color} transparent opacity={0.7} />
            </mesh>
            <mesh position={[ring.r, 0, 0]}>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshBasicMaterial color={ring.color} />
            </mesh>
          </group>
        </group>
      ))}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparklePos, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.035} sizeAttenuation transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  )
}
