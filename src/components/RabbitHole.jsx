import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* The Rabbit Hole -------------------------------------------------------
   A full-screen dive. The camera falls down the throat of a warped
   tunnel toward a bright singularity; space streaks past; everything
   whites out and we hand control back to the router. Used as the
   transition when you commit to a topic or pull "go deeper".

   Pure custom shader work — no canned post-processing. Honours
   reduced-motion by collapsing to a quick fade.
------------------------------------------------------------------------ */

const DURATION = 2600 // ms, full dive

const tunnelVertex = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const tunnelFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying float vDepth;
  uniform float uTime;
  uniform float uSpeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uCore;

  // cheap value noise
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    float a = hash(i), b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  float fbm(vec2 p){
    float v = 0.0, amp = 0.5;
    for(int i = 0; i < 5; i++){ v += amp * noise(p); p *= 2.03; amp *= 0.5; }
    return v;
  }

  void main() {
    // vUv.x wraps around the tube, vUv.y runs down its length
    float flow = vUv.y * 4.0 - uTime * (1.4 + uSpeed * 3.0);
    float swirl = vUv.x * 6.2831 + uTime * 0.25;

    float n = fbm(vec2(swirl * 1.6, flow));
    float streak = fbm(vec2(swirl * 3.0, flow * 2.4 + 10.0));
    streak = pow(streak, 2.0);

    vec3 col = mix(uColorA, uColorB, n);
    col += streak * 0.9;

    // pull toward a bright core the deeper we look
    float depthFade = clamp(1.0 - vDepth / 34.0, 0.0, 1.0);
    col = mix(col, uCore, pow(depthFade, 2.2) * (0.4 + uSpeed * 0.6));

    // dim the near rim so the throat reads as a hole
    col *= smoothstep(0.02, 0.5, vUv.y) * 0.6 + 0.5;

    gl_FragColor = vec4(col, 1.0);
  }
`

function Tunnel({ progressRef }) {
  const matRef = useRef()
  const camGroup = useRef()

  const curve = useMemo(() => {
    const pts = []
    for (let i = 0; i < 12; i++) {
      pts.push(
        new THREE.Vector3(
          Math.sin(i * 0.6) * 2.4,
          Math.cos(i * 0.4) * 2.0,
          -i * 8,
        ),
      )
    }
    return new THREE.CatmullRomCurve3(pts)
  }, [])

  const geo = useMemo(
    () => new THREE.TubeGeometry(curve, 240, 3.4, 40, false),
    [curve],
  )

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: 0 },
      uColorA: { value: new THREE.Color('#3a1d6e') },
      uColorB: { value: new THREE.Color('#0b1e4d') },
      uCore: { value: new THREE.Color('#fff4d6') },
    }),
    [],
  )

  useFrame((state, delta) => {
    const p = progressRef.current // 0..1 eased
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta * (0.4 + p * 3.5)
      matRef.current.uniforms.uSpeed.value = p
    }
    // fly the camera down the curve
    const t = Math.min(0.92, p * 0.92)
    const pos = curve.getPointAt(t)
    const look = curve.getPointAt(Math.min(0.999, t + 0.03))
    state.camera.position.set(pos.x, pos.y, pos.z)
    state.camera.lookAt(look)
    state.camera.fov = 70 + p * 45
    state.camera.updateProjectionMatrix()
    if (camGroup.current) camGroup.current.rotation.z += delta * (0.2 + p * 1.4)
  })

  return (
    <group ref={camGroup}>
      <mesh geometry={geo}>
        <shaderMaterial
          ref={matRef}
          vertexShader={tunnelVertex}
          fragmentShader={tunnelFragment}
          uniforms={uniforms}
          side={THREE.BackSide}
        />
      </mesh>
      <Streaks progressRef={progressRef} />
      <mesh position={curve.getPointAt(0.98)}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshBasicMaterial color="#fff4d6" />
      </mesh>
    </group>
  )
}

function Streaks({ progressRef }) {
  const ref = useRef()
  const count = 900
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const r = 1.6 + Math.random() * 1.6
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = Math.sin(a) * r
      arr[i * 3 + 2] = -Math.random() * 90
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    const p = progressRef.current
    const g = ref.current
    if (!g) return
    const arr = g.geometry.attributes.position.array
    const v = delta * (12 + p * 220)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 2] += v
      if (arr[i * 3 + 2] > state.camera.position.z) arr[i * 3 + 2] -= 90
    }
    g.geometry.attributes.position.needsUpdate = true
    g.material.opacity = 0.15 + p * 0.55
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#dfe8ff"
        size={0.06}
        transparent
        opacity={0.2}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function RabbitHole({ onComplete }) {
  const progressRef = useRef(0)
  const [flash, setFlash] = useState(0)
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) {
      const id = setTimeout(onComplete, 260)
      return () => clearTimeout(id)
    }
    const start = performance.now()
    let raf
    const tick = (now) => {
      const raw = Math.min(1, (now - start) / DURATION)
      // ease-in-cubic then a hard acceleration at the end
      progressRef.current = raw < 0.85 ? raw * raw : 0.72 + (raw - 0.85) * 4.6
      if (raw > 0.78) setFlash((raw - 0.78) / 0.22)
      if (raw >= 1) {
        onComplete()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete, reduced])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#05030c',
      }}
    >
      {!reduced && (
        <Canvas camera={{ fov: 70, near: 0.1, far: 400 }} dpr={[1, 1.75]}>
          <Tunnel progressRef={progressRef} />
        </Canvas>
      )}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: '#fff8e6',
          opacity: reduced ? 0 : flash,
          transition: 'opacity 120ms linear',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
