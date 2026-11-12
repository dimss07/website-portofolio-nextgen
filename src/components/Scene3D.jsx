import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import DigitalCore from './3d/DigitalCore.jsx'
import Particles from './3d/Particles.jsx'
import FloatingObjects from './3d/FloatingObjects.jsx'
import { sceneState } from '../animations/sceneState.js'
import { trackScroll } from '../animations/scrollAnimations.js'
import { amp, settings } from '../config.js'
import { useTier } from '../utils/device.js'

// Kamera bergerak menyusuri "dunia" mengikuti scroll, dan melompat maju saat warp.
function CameraRig() {
  const camera = useThree((s) => s.camera)
  useFrame((_, dt) => {
    const p = sceneState.scroll
    const m = sceneState.mouse
    const k = 1 - Math.pow(0.001, dt) // smoothing yang tidak bergantung pada FPS
    const tx = Math.sin(p * Math.PI * 3) * amp(0.9) + m.x * amp(0.35)
    const ty = -p * 11 + m.y * amp(0.25)
    const tz = 7 - p * 1.5 - sceneState.warp * 4.5
    camera.position.x += (tx - camera.position.x) * k
    camera.position.y += (ty - camera.position.y) * k
    camera.position.z += (tz - camera.position.z) * k
    camera.fov = 50 + sceneState.warp * 20
    camera.updateProjectionMatrix()
    camera.lookAt(camera.position.x * 0.3, camera.position.y, 0)
    camera.rotation.z += Math.sin(p * Math.PI * 4) * amp(0.03)
  })
  return null
}

// Dua lampu warna yang bergerak mengikuti mouse = pencahayaan dinamis
function Lights() {
  const a = useRef()
  const b = useRef()
  useFrame(({ clock }) => {
    const m = sceneState.mouse
    const t = clock.elapsedTime
    const y = -sceneState.scroll * 11
    a.current.position.set(m.x * 5 + 3, m.y * 3 + 3 + y, 4)
    b.current.position.set(-4 - m.x * 3, -2 + Math.sin(t * 0.4) * 2 + y, 3)
  })
  return (
    <>
      <pointLight ref={a} color="#22d3ee" intensity={60} distance={18} />
      <pointLight ref={b} color="#a855f7" intensity={50} distance={16} />
    </>
  )
}

export default function Scene3D() {
  const tier = useTier()
  const mobile = tier === 'mobile'

  useEffect(() => {
    const stopScroll = trackScroll()
    const onMove = (e) => {
      sceneState.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      sceneState.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      stopScroll()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 7], fov: 50, near: 0.1, far: 60 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#04050b', 9, 28]} />
        <ambientLight intensity={0.4} />
        <Lights />
        <Suspense fallback={null}>
          {/* Environment buatan sendiri dari Lightformer: tidak perlu mengunduh file HDR */}
          <Environment resolution={64} frames={1}>
            <Lightformer form="ring" intensity={3} color="#22d3ee" position={[0, 4, -6]} scale={6} />
            <Lightformer intensity={2} color="#a855f7" position={[-6, 0, 2]} scale={[4, 8, 1]} rotation-y={Math.PI / 2} />
            <Lightformer intensity={1.5} color="#ffffff" position={[6, 2, 2]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
          </Environment>
        </Suspense>
        <CameraRig />
        <DigitalCore sparkles={settings.coreSparkles[tier]} />
        <Particles count={settings.particles[tier]} />
        <FloatingObjects count={settings.floatingObjects[tier]} />
      </Canvas>
    </div>
  )
}
