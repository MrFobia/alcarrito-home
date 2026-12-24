import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import hero from '../assets/img/hero.jpg'
import envio from '../assets/img/hero-envio.jpg'
import heroVideo from '../assets/hero-audifonos.mp4'
import envioVideo from '../assets/hero-envio.mp4'
import { Button, Chip, ChipGroup, Icon } from 'antonia-bookcase'
import { POPULARES } from '../data/buscar'
import { goToSearch } from '../router'
import { irA } from '../scroll'
import { Dock } from './Dock'
import { BUSCADOR_HERO } from './useBuscadorHero'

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
// El despacho de Inter Rapidísimo solo se nombra en la escena 2.
const slides: { img: string; video?: string; title: [string, string]; sub: string }[] = [
  {
    img: hero,
    video: heroVideo,
    title: ['Todo lo que eleva tu ritmo,', 'en un solo lugar.'],
    sub: 'Tecnología, diseño industrial y hogar moderno, elegidos para tu día a día.',
  },
  {
    img: envio,
    video: envioVideo,
    title: ['Lo eliges hoy,', 'llega mañana.'],
    sub: 'Despacho 24 h con Inter Rapidísimo a Bogotá y Medellín.',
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

  const [pausado, setPausado] = useState(false)
  // Mientras se usa el buscador el titular no cambia: distrae de lo que se está escribiendo.
  const [buscando, setBuscando] = useState(false)
  useEffect(() => {
    const on = () => setBuscando(!!document.activeElement?.closest('[role=search]'))
    const off = () => setTimeout(on) // al salir, el foco nuevo se conoce en el siguiente turno
    document.addEventListener('focusin', on)
    document.addEventListener('focusout', off)
    return () => {
      document.removeEventListener('focusin', on)
      document.removeEventListener('focusout', off)
    }
  }, [])
  const quieto = pausado || buscando

  const next = useCallback(() => setActive((a) => (a + 1) % slides.length), [])

  // Una escena con video avanza cuando el video termina; sin video, a los 6 s.
  useEffect(() => {
    if (quieto || (vid && slides[active].video)) return
    const t = window.setTimeout(next, 6000)
    return () => window.clearTimeout(t)
  }, [active, vid, next, quieto])

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) v.currentTime = 0
      else v.pause()
    })
  }, [active, vid])

  useEffect(() => {
    const v = videoRefs.current[active]
    if (!v) return
    if (pausado) {
      v.pause()
      if (v.currentTime === 0) v.currentTime = 4 // el primer cuadro es casi negro
      return
    }
    // Terminó mientras se usaba el buscador: sigue con la otra escena.
    if (v.ended && !buscando) next()
    // Solo un bloqueo real del navegador apaga los videos; un AbortError (pausa, recarga en caliente) no.
    else if (!v.ended) v.play().catch((e: DOMException) => e.name === 'NotAllowedError' && setVid(false))
  }, [active, vid, pausado, buscando, next])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }

  const s = slides[active]
  const fade = Math.max(0, 1 - y / 520)

  return (
    <section ref={ref} onMouseMove={onMove} className="relative -mt-16 h-[620px] overflow-hidden tablet:-mt-20 tablet:h-[680px] desktop:-mt-24 desktop:h-[clamp(560px,calc(100svh-230px),760px)]">
      {/* En escritorio la escena va a la derecha, sin texto encima, y se funde con el negro hacia la izquierda. */}
      <div className="absolute inset-0 will-change-transform desktop:-right-[8%] desktop:left-[28%] desktop:[mask-image:linear-gradient(to_right,transparent,#000_30%)]" style={{ transform: `translate3d(${m.x * -14}px, ${y * 0.38 + m.y * -10}px, 0) scale(1.08)` }}>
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
                  onEnded={() => !quieto && next()}
                  onError={() => setVid(false)}
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0'}`}
                />
              ),
          )}
      </div>
      <div
        className="pointer-events-none absolute left-1/2 -ml-[380px] h-[440px] w-[760px] rounded-full bg-[#4F6BFF] opacity-[.24] blur-[70px] desktop:hidden"
        style={{ top: 90, transform: `translate3d(${m.x * 40}px, ${m.y * 30 + y * 0.15}px, 0)` }}
      />
      <div className="absolute inset-0 -bottom-1 bg-[linear-gradient(180deg,#00000052_0%,#0000008f_52%,#000000fa_100%)] desktop:bg-[linear-gradient(180deg,#000000b3_0%,#00000000_24%,#00000000_62%,#000_97%)]" />

      <div className="relative mx-auto h-full max-w-[1440px]">
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center px-canva pt-[104px] text-center tablet:pt-[150px] desktop:mx-0 desktop:h-full desktop:max-w-none desktop:items-start desktop:justify-center desktop:pb-16 desktop:pt-24 desktop:text-left" style={{ opacity: fade, transform: `translateY(${y * 0.12}px)` }}>
        <h1 key={active} className="animate-fade-up text-balance text-[40px] font-medium leading-[44px] tracking-[-0.8px] tablet:text-[48px] tablet:leading-[52px] wide:text-[58px] wide:leading-[64px] wide:tracking-[-1.1px]">
          {s.title[0]}
          <br />
          {s.title[1]}
        </h1>
        <p key={'s' + active} className="animate-fade-up mt-4 min-h-[48px] max-w-[640px] text-[16px] font-normal leading-[24px] tablet:mt-5 tablet:min-h-[52px] desktop:min-h-0 desktop:max-w-[480px] wide:max-w-[640px] tablet:text-[18px] tablet:leading-[26px] text-sub">
          {s.sub}
        </p>
        {/* Reserva el lugar del buscador, que vive en el encabezado y se ubica aquí mientras la página está arriba. */}
        <div id={BUSCADOR_HERO} className="mt-6 h-16 w-full max-w-[720px] tablet:mt-7 desktop:max-w-[560px] wide:max-w-[640px]" />
        <div className="mt-5 flex flex-col items-center gap-3 tablet:flex-row">
          <p id="hero-populares" className="text-[13px] leading-5 text-sub">Popular ahora</p>
          <ChipGroup aria-labelledby="hero-populares" className="flex flex-wrap justify-center gap-2 desktop:justify-start">
            {POPULARES.map((t) => <Chip key={t} icon={false} onClick={() => goToSearch(t)}>{t}</Chip>)}
          </ChipGroup>
        </div>
      </div>

      {/* Pie del hero: escenas y pausa a la izquierda, y al centro el botón que baja al contenido. */}
      <div className="absolute inset-x-canva bottom-4 grid grid-cols-[1fr_auto_1fr] items-center desktop:bottom-5" style={{ opacity: fade }}>
        <div className="flex items-center">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Escena ${i + 1}`}
              onClick={() => setActive(i)}
              aria-current={i === active}
              className="group flex h-11 min-w-6 cursor-pointer items-center rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-white' : 'w-2 bg-white/50 group-hover:bg-white'}`} />
            </button>
          ))}
          <Button variant="tertiary" size="xs" iconOnly aria-label={pausado ? 'Reanudar las escenas' : 'Pausar las escenas'} onClick={() => setPausado((v) => !v)}>
            <Icon name={pausado ? 'play' : 'pause'} size={16} />
          </Button>
        </div>
        <Button variant="secondary" size="sm" iconOnly aria-label="Ver más contenido" onClick={() => irA('universos')}>
          <Icon name="chevron-down" size={20} className="aviso-scroll" />
        </Button>
      </div>
      </div>
      <Dock />
    </section>
  )
}
