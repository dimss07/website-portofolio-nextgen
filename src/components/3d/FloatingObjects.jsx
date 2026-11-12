import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../../animations/sceneState.js'

const PALETTE = ['#22d3ee', '#2f6bff', '#a855f7'].map((c) => new THREE.Color(c))

// Satu InstancedMesh = satu draw call untuk banyak objek.
function Batch({ count, kind }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        // Disebar di kiri/kanan agar tidak menutupi teks di tengah
        x: (i % 2 ? 1 : -1) * (3 + Math.random() * 5),
        y: 1 - Math.random() * 15,
        z: -2 - Math.random() * 7,
        s: 0.25 + Math.random() * 0.55,
        speed: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        rot: [Math.random(), Math.random(), Math.random()],
      })),
    [count],
  )

  useLayoutEffect(() => {
    items.forEach((_, i) => ref.current.setColorAt(i, PALETTE[i % PALETTE.length]))
    ref.current.instanceColor.needsUpdate = true
  }, [items])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * sceneState.motion
    items.forEach((d, i) => {
      dummy.position.set(d.x + Math.sin(t * d.speed + d.phase) * 0.3, d.y + Math.cos(t * d.speed * 0.8 + d.phase) * 0.4, d.z)
      dummy.rotation.set(t * d.rot[0] * 0.5, t * d.rot[1] * 0.5, t * d.rot[2] * 0.3)
      dummy.scale.setScalar(d.s)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      {kind === 'octa' && <octahedronGeometry args={[1, 0]} />}
      {kind === 'ico' && <icosahedronGeometry args={[1, 0]} />}
      {kind === 'torus' && <torusGeometry args={[1, 0.08, 6, 24]} />}
      <meshBasicMaterial wireframe transparent opacity={0.55} />
    </instancedMesh>
  )
}

export default function FloatingObjects({ count = 24 }) {
  const per = Math.max(2, Math.floor(count / 3))
  return (
    <>
      <Batch count={per} kind="octa" />
      <Batch count={per} kind="ico" />
      <Batch count={per} kind="torus" />
    </>
  )
}
