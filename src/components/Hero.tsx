import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import hero from '../assets/img/hero.jpg'
import tiendas from '../assets/img/hero-tiendas.jpg'
import envio from '../assets/img/hero-envio.jpg'
import heroVideo from '../assets/hero-audifonos.mp4'
import tiendasVideo from '../assets/hero-tiendas.mp4'
import envioVideo from '../assets/hero-envio.mp4'
import { Button } from 'antonia-bookcase'
import { Dock } from './Dock'

// Three.js va en su propio chunk: el titular, los botones y la barra salen primero con la foto como respaldo.
const HeroTransition = lazy(() => import('./HeroTransition'))

class GlGuard extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2') ?? document.createElement('canvas').getContext('webgl')
    ;(gl?.getExtension('WEBGL_lose_context') as { loseContext(): void } | null)?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

// Sin efecto con movimiento reducido, ahorro de datos o celulares de pocos recursos.
function useEffectAllowed() {
  const [ok, setOk] = useState(() => {
    const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    const slow = (n.hardwareConcurrency ?? 8) <= 4 || (n.deviceMemory ?? 8) <= 4 || !!n.connection?.saveData
    const phone = matchMedia('(pointer: coarse)').matches && innerWidth < 900
    return !matchMedia('(prefers-reduced-motion: reduce)').matches && !(phone && slow) && hasWebGL()
  })
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => mq.matches && setOk(false)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return [ok, setOk] as const
}

// Cada escena: foto (respaldo y textura del efecto) y video opcional generado con Gemini/Veo.
// Las cards flotantes cambian con la escena; el despacho de Inter Rapidísimo solo se nombra en la escena 3.
type Flotante = { label: string; text: string; href?: string }
const slides: { img: string; video?: string; title: [string, string]; sub: string; cards: [Flotante, Flotante] }[] = [
  {
    img: hero,
    video: heroVideo,
    title: ['Todo lo que eleva tu ritmo,', 'en un solo lugar.'],
    sub: 'Tecnología, diseño industrial y hogar moderno, elegidos para tu día a día.',
    cards: [
      { label: 'EN ESCENA · AUDIO', text: 'Studio ANC Pro · $ 489.000', href: '#destacado' },
      { label: 'ACÚSTICA', text: 'ANC 42 dB · 40 h de batería', href: '#destacado' },
    ],
  },
  {
    img: tiendas,
    video: tiendasVideo,
    title: ['Tiendas de todo el país,', 'en un solo carrito.'],
    sub: 'Café de origen, artesanía y tecnología de tiendas verificadas de toda Colombia.',
    cards: [
      { label: 'TIENDA DESTACADA · CAFÉ', text: 'Altos del Huila · Pitalito', href: '#tiendas' },
      { label: 'ARTESANÍA', text: 'Kanas Wayuu · Riohacha', href: '#tiendas' },
    ],
  },
  {
    img: envio,
    video: envioVideo,
    title: ['Lo eliges hoy,', 'llega mañana.'],
    sub: 'Despacho 24 h con Inter Rapidísimo a Bogotá y Medellín.',
    cards: [
      { label: 'EN LA CAJA', text: 'Audio, reloj y café de origen' },
      { label: 'ENVÍO', text: 'Sin costo en tu pedido' },
    ],
  },
]

const images = slides.map((s) => s.img)

export function Hero() {
  const [active, setActive] = useState(0)
  const [y, setY] = useState(0)
  const [m, setM] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLElement>(null)
  const [fx, setFx] = useEffectAllowed()
  const [glReady, setGlReady] = useState(false)
  // Videos de las escenas. Sin video con movimiento reducido o ahorro de datos: queda la foto.
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [vid, setVid] = useState(() => {
    const n = navigator as Navigator & { connection?: { saveData?: boolean } }
    return !matchMedia('(prefers-reduced-motion: reduce)').matches && !n.connection?.saveData
  })
  const onReady = useCallback(() => setGlReady(true), [])
  const onFail = useCallback(() => {
    setFx(false)
    setGlReady(false)
  }, [setFx])

  useEffect(() => {
    if (fx) return
    images.forEach((src) => (new Image().src = src)) // sin efecto: precarga para que el cambio sea inmediato
  }, [fx])

  useEffect(() => {
    const on = () => setY(window.scrollY)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const next = useCallback(() => setActive((a) => (a + 1) % slides.length), [])

  // Una escena con video avanza cuando el video termina; sin video, a los 6 s.
  useEffect(() => {
    if (vid && slides[active].video) return
    const t = window.setTimeout(next, 6000)
    return () => window.clearTimeout(t)
  }, [active, vid, next])

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) {
        v.currentTime = 0
        // Solo un bloqueo real del navegador apaga los videos; un AbortError (pausa, recarga en caliente) no.
        v.play().catch((e: DOMException) => e.name === 'NotAllowedError' && setVid(false))
      } else v.pause()
    })
  }, [active, vid])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }

  const s = slides[active]
  const fade = Math.max(0, 1 - y / 520)

  return (
    <section ref={ref} onMouseMove={onMove} className="relative h-[740px] overflow-hidden">
      <div className="absolute inset-0 will-change-transform" style={{ transform: `translate3d(${m.x * -14}px, ${y * 0.38 + m.y * -10}px, 0) scale(1.08)` }}>
        <img src={images[active]} alt="" className="size-full object-cover" />
        {fx && (
          <GlGuard onFail={onFail}>
            <Suspense fallback={null}>
              <div className={`absolute inset-0 transition-opacity duration-300 ${glReady ? 'opacity-100' : 'opacity-0'}`}>
                <HeroTransition urls={images} index={active} onReady={onReady} />
              </div>
            </Suspense>
          </GlGuard>
        )}
        {vid &&
          slides.map(
            (sl, i) =>
              sl.video && (
                <video
                  key={i}
                  ref={(el) => {
                    videoRefs.current[i] = el
                  }}
                  src={sl.video}
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  onEnded={next}
                  onError={() => setVid(false)}
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0'}`}
                />
              ),
          )}
      </div>
      <div
        className="pointer-events-none absolute h-[440px] w-[760px] rounded-full bg-[#4F6BFF] opacity-[.24] blur-[70px]"
        style={{ left: 340, top: 90, transform: `translate3d(${m.x * 40}px, ${m.y * 30 + y * 0.15}px, 0)` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#00000052_0%,#0000008f_52%,#000000fa_100%)]" />

      <div className="relative mx-auto h-full max-w-[1440px]">
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center pt-[200px] text-center" style={{ opacity: fade, transform: `translateY(${y * 0.12}px)` }}>
        <h1 key={active} className="animate-fade-up text-[58px] font-medium leading-[64px] tracking-[-1.1px]">
          {s.title[0]}
          <br />
          {s.title[1]}
        </h1>
        <p key={'s' + active} className="animate-fade-up mt-5 min-h-[52px] max-w-[640px] text-[18px] font-normal leading-[26px] text-sub">
          {s.sub}
        </p>
        <div className="mt-5 flex gap-[14px]">
          <Button onClick={() => document.getElementById('universos')?.scrollIntoView()}>Explorar tecnología</Button>
          <Button variant="secondary" onClick={() => document.getElementById('destacado')?.scrollIntoView()}>Ver escena interactiva</Button>
        </div>
      </div>

      <div className="absolute right-[48px] top-[326px] flex flex-col items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Escena ${i + 1}`}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-full transition-all duration-300 ${i === active ? 'h-6 w-3 border-2 border-white' : 'size-3 bg-ink hover:bg-white'}`}
          />
        ))}
      </div>

      {s.cards.map((c, i) => {
        const Tag = c.href ? 'a' : 'div'
        return (
          <div
            key={i}
            className={`absolute top-[532px] ${i === 0 ? 'left-[76px] w-[248px]' : 'left-[1096px] w-[268px]'}`}
            style={{ transform: `translate3d(${m.x * 18}px, ${m.y * 12 - y * 0.08}px, 0)` }}
          >
            <Tag
              key={active}
              href={c.href}
              className={`animate-fade-up flex flex-col gap-1 rounded-2xl border border-[#ffffff24] bg-[#12141a9e] px-[18px] py-[14px] backdrop-blur-md transition ${c.href ? 'hover:-translate-y-1 hover:border-white/40' : ''}`}
            >
              <p className="text-[11px] font-medium leading-5 text-sub">{c.label}</p>
              <p className="text-[16px] font-semibold leading-5">{c.text}</p>
            </Tag>
          </div>
        )
      })}
      </div>
      <Dock />
    </section>
  )
}
