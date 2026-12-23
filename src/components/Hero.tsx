import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import hero from '../assets/img/hero.jpg'
import envio from '../assets/img/hero-envio.jpg'
import heroVideo from '../assets/hero-audifonos.mp4'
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
// Las cards flotantes cambian con la escena; el despacho de Inter Rapidísimo solo se nombra en la escena 2.
type Flotante = { label: string; text: string; href?: string }
const slides: { img: string; video?: string; title: [string, string]; sub: string; cards: [Flotante, Flotante] }[] = [
  {
    img: hero,
    video: heroVideo,
    title: ['Todo lo que eleva tu ritmo,', 'en un solo lugar.'],
    sub: 'Tecnología, diseño industrial y hogar moderno, elegidos para tu día a día.',
    cards: [
      { label: 'EN ESCENA · AUDIO', text: 'Studio ANC Pro · $\u00a0489.000', href: '#destacado' },
      { label: 'ACÚSTICA', text: 'ANC 42 dB · 40 h de batería', href: '#destacado' },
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
    <section ref={ref} onMouseMove={onMove} className="relative h-[700px] overflow-hidden tablet:h-[740px]">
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
        className="pointer-events-none absolute left-1/2 -ml-[380px] h-[440px] w-[760px] rounded-full bg-[#4F6BFF] opacity-[.24] blur-[70px]"
        style={{ top: 90, transform: `translate3d(${m.x * 40}px, ${m.y * 30 + y * 0.15}px, 0)` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#00000052_0%,#0000008f_52%,#000000fa_100%)]" />

      <div className="relative mx-auto h-full max-w-[1440px]">
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center px-canva pt-14 tablet:pt-[200px] text-center" style={{ opacity: fade, transform: `translateY(${y * 0.12}px)` }}>
        <h1 key={active} className="animate-fade-up text-balance text-[40px] font-medium leading-[44px] tracking-[-0.8px] tablet:text-[48px] tablet:leading-[52px] desktop:text-[58px] desktop:leading-[64px] desktop:tracking-[-1.1px]">
          {s.title[0]}
          <br />
          {s.title[1]}
        </h1>
        <p key={'s' + active} className="animate-fade-up mt-4 min-h-[48px] max-w-[640px] text-[16px] font-normal leading-[24px] tablet:mt-5 tablet:min-h-[52px] tablet:text-[18px] tablet:leading-[26px] text-sub">
          {s.sub}
        </p>
        <div className="mt-5 flex w-full flex-col gap-3 tablet:w-auto tablet:flex-row tablet:gap-[14px]">
          <Button onClick={() => document.getElementById('universos')?.scrollIntoView()}>Explorar tecnología</Button>
          <Button variant="secondary" onClick={() => document.getElementById('destacado')?.scrollIntoView()}>Ver escena interactiva</Button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-[196px] flex items-center justify-center tablet:inset-x-auto tablet:bottom-auto tablet:right-1 tablet:top-[300px] tablet:flex-col desktop:right-8 desktop:top-[320px]">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Escena ${i + 1}`}
            onClick={() => setActive(i)}
            aria-current={i === active}
            className="group grid size-11 cursor-pointer place-items-center tablet:h-9"
          >
            <span className={`rounded-full transition-all duration-300 ${i === active ? 'h-3 w-6 border-2 border-white tablet:h-6 tablet:w-3' : 'size-3 bg-ink group-hover:bg-white'}`} />
          </button>
        ))}
      </div>

      {/* Móvil: las dos cards en una fila sobre el dock. Desde tablet, `contents` y cada una flota a un lado. */}
      <div className="absolute inset-x-canva bottom-[112px] grid grid-cols-2 gap-3 tablet:contents">
      {s.cards.map((c, i) => {
        const Tag = c.href ? 'a' : 'div'
        return (
          <div
            key={i}
            className={`tablet:absolute tablet:top-[532px] ${i === 0 ? 'tablet:left-canva tablet:w-[248px] wide:left-[76px]' : 'tablet:right-canva tablet:w-[268px] wide:right-[76px]'}`}
            style={{ transform: `translate3d(${m.x * 18}px, ${m.y * 12 - y * 0.08}px, 0)` }}
          >
            <Tag
              key={active}
              href={c.href}
              className={`animate-fade-up flex h-full flex-col gap-1 rounded-2xl border border-[#ffffff24] bg-[#12141a9e] px-3 py-2 tablet:px-[18px] tablet:py-[14px] backdrop-blur-md transition ${c.href ? 'hover:-translate-y-1 hover:border-white/40' : ''}`}
            >
              <p className="text-[11px] font-medium leading-5 text-sub">{c.label}</p>
              <p className="text-[14px] font-semibold leading-5 tablet:text-[16px]">{c.text}</p>
            </Tag>
          </div>
        )
      })}
      </div>
      </div>
      <Dock />
    </section>
  )
}
