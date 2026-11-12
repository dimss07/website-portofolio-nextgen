import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../../animations/sceneState.js'

// Objek mini yang terus berputar (dipakai di kartu identitas)
function Knot() {
  const group = useRef()
  useFrame((_, dt) => {
    group.current.rotation.x += dt * 0.5 * sceneState.motion
    group.current.rotation.y += dt * 0.7 * sceneState.motion
  })
  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[0.8, 0.22, 120, 16]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.75} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshBasicMaterial color="#a855f7" wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshBasicMaterial color="#ffffff" blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  )
}

export default function MiniObject({ active = true }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.6], fov: 45 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true }}
    >
      <Knot />
    </Canvas>
  )
}
