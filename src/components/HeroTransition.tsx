// Transición de slides del hero con Three.js (R3F). Se carga con React.lazy desde Hero.tsx.
// Idea del ejemplo oficial "postprocessing / transition": una textura de ruido decide en qué
// momento cada píxel pasa de la imagen A a la B; aquí se mezcla con un barrido de izquierda a derecha.
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { DataTexture, LinearFilter, RGBAFormat, ShaderMaterial, TextureLoader, Vector2 } from 'three'
import type { Texture } from 'three'

const DURATION = 1.1 // segundos

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0); // plano a pantalla completa
  }
`

const fragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uA, uB, uNoise;
  uniform vec2 uSizeA, uSizeB, uRes;
  uniform float uProgress;
  varying vec2 vUv;

  // object-fit: cover
  vec2 cover(vec2 uv, vec2 img, vec2 res) {
    float r = res.x / res.y, i = img.x / img.y;
    vec2 s = r > i ? vec2(1.0, i / r) : vec2(r / i, 1.0);
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    float soft = 0.18;
    float n = mix(texture2D(uNoise, vUv * vec2(2.0, 1.2)).r, vUv.x, 0.55); // ruido + barrido
    float p = uProgress * (1.0 + 2.0 * soft) - soft;
    float m = smoothstep(n - soft, n + soft, p);
    vec2 push = vec2(0.035 * (1.0 - m) * uProgress, 0.0); // leve empuje en la zona de mezcla
    vec4 a = texture2D(uA, cover(vUv, uSizeA, uRes) + push);
    vec4 b = texture2D(uB, cover(vUv, uSizeB, uRes) - push * 0.5);
    gl_FragColor = vec4(mix(a.rgb, b.rgb, m), 1.0);
  }
`

function makeNoise(size = 128) {
  const grid = (n: number) => Float32Array.from({ length: n * n }, () => Math.random())
  const layers = [
    { n: 6, w: 0.55, v: grid(6) },
    { n: 14, w: 0.3, v: grid(14) },
    { n: 30, w: 0.15, v: grid(30) },
  ]
  const smooth = (t: number) => t * t * (3 - 2 * t)
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let v = 0
      for (const { n, w, v: g } of layers) {
        const fx = (x / size) * n, fy = (y / size) * n
        const x0 = Math.floor(fx), y0 = Math.floor(fy)
        const tx = smooth(fx - x0), ty = smooth(fy - y0)
        const at = (i: number, j: number) => g[(j % n) * n + (i % n)]
        const top = at(x0, y0) * (1 - tx) + at(x0 + 1, y0) * tx
        const bot = at(x0, y0 + 1) * (1 - tx) + at(x0 + 1, y0 + 1) * tx
        v += (top * (1 - ty) + bot * ty) * w
      }
      const o = (y * size + x) * 4
      data[o] = data[o + 1] = data[o + 2] = Math.round(Math.min(1, Math.max(0, v)) * 255)
      data[o + 3] = 255
    }
  }
  const tex = new DataTexture(data, size, size, RGBAFormat)
  tex.minFilter = tex.magFilter = LinearFilter
  tex.needsUpdate = true
  return tex
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const sizeOf = (t: Texture) => new Vector2((t.image as HTMLImageElement).width, (t.image as HTMLImageElement).height)

function Scene({ urls, index, onReady }: { urls: string[]; index: number; onReady: () => void }) {
  const textures = useLoader(TextureLoader, urls)
  const noise = useMemo(() => makeNoise(), [])
  const mat = useRef<ShaderMaterial>(null)
  const st = useRef({ from: index, to: index, p: 1 })
  const invalidate = useThree((s) => s.invalidate)
  const uniforms = useMemo(
    () => ({
      uA: { value: textures[index] },
      uB: { value: textures[index] },
      uNoise: { value: noise },
      uSizeA: { value: sizeOf(textures[index]) },
      uSizeB: { value: sizeOf(textures[index]) },
      uRes: { value: new Vector2(1, 1) },
      uProgress: { value: 1 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [textures, noise],
  )

  useEffect(() => {
    const id = requestAnimationFrame(onReady) // tras pintar el primer fotograma
    return () => cancelAnimationFrame(id)
  }, [onReady])

  useEffect(() => {
    const s = st.current
    if (s.to === index) return
    if (s.p > 0.5) s.from = s.to // si había una transición a medias, parte de lo que más se veía
    s.to = index
    s.p = 0
    invalidate()
  }, [index, invalidate])

  useFrame(({ size }, dt) => {
    const s = st.current
    const m = mat.current
    if (!m) return
    if (s.p < 1) s.p = Math.min(1, s.p + Math.min(dt, 0.05) / DURATION)
    const u = m.uniforms
    u.uA.value = textures[s.from]
    u.uB.value = textures[s.to]
    u.uSizeA.value = sizeOf(textures[s.from])
    u.uSizeB.value = sizeOf(textures[s.to])
    u.uRes.value.set(size.width, size.height)
    u.uProgress.value = ease(s.p)
    if (s.p < 1) invalidate()
    else s.from = s.to
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthTest={false} depthWrite={false} />
    </mesh>
  )
}

export default function HeroTransition({ urls, index, onReady }: { urls: string[]; index: number; onReady: () => void }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'low-power' }} className="!absolute inset-0" aria-hidden>
      <Scene urls={urls} index={index} onReady={onReady} />
    </Canvas>
  )
}
