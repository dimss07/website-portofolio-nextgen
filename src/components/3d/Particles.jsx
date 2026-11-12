import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../../animations/sceneState.js'
import { amp } from '../../config.js'

// ShaderMaterial: gerak melayang dihitung di GPU, jadi ribuan partikel tetap ringan.
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixel;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.3 + position.y * 0.7) * 0.25;
    p.y += cos(uTime * 0.25 + position.x * 0.6) * 0.25;
    p.z += sin(uTime * 0.2 + position.x) * 0.2;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uSize * aScale * uPixel / -mv.z, 22.0 * uPixel);
    vColor = aColor;
    vAlpha = clamp(1.0 - (-mv.z - 4.0) / 22.0, 0.0, 1.0) * smoothstep(1.2, 3.5, -mv.z);
  }
`
const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`

const PALETTE = ['#22d3ee', '#2f6bff', '#a855f7', '#ffffff'].map((c) => new THREE.Color(c))

export default function Particles({ count = 1500 }) {
  const mat = useRef()
  const pts = useRef()
  const gl = useThree((s) => s.gl)

  const { positions, scales, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions.set([(Math.random() - 0.5) * 32, -15 + Math.random() * 21, -12 + Math.random() * 16], i * 3)
      scales[i] = 0.4 + Math.random() * 1.1
      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)]
      colors.set([c.r, c.g, c.b], i * 3)
    }
    return { positions, scales, colors }
  }, [count])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 30 }, uPixel: { value: Math.min(gl.getPixelRatio(), 2) } }),
    [gl],
  )

  useFrame(({ clock }) => {
    mat.current.uniforms.uTime.value = clock.elapsedTime * sceneState.motion
    // Parallax halus mengikuti mouse
    pts.current.position.x = THREE.MathUtils.lerp(pts.current.position.x, -sceneState.mouse.x * amp(0.6), 0.04)
  })

  return (
    <points ref={pts} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
