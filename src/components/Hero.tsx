import { useEffect, useRef, useState } from 'react'
import hero from '../assets/img/hero.jpg'
import heroVideo from '../assets/hero-audifonos.mp4'
import { Button, Chip, ChipGroup, Icon } from 'antonia-bookcase'
import { POPULARES } from '../data/buscar'
import { goToSearch } from '../router'
import { irA } from '../scroll'
import { Dock } from './Dock'
import { BUSCADOR_HERO } from './useBuscadorHero'

export function Hero() {
  const [y, setY] = useState(0)
  const [m, setM] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  // Sin video con movimiento reducido o ahorro de datos: queda la foto.
  const [vid, setVid] = useState(() => {
    const n = navigator as Navigator & { connection?: { saveData?: boolean } }
    return !matchMedia('(prefers-reduced-motion: reduce)').matches && !n.connection?.saveData
  })
  useEffect(() => {
    const on = () => setY(window.scrollY)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const [pausado, setPausado] = useState(false)
  // El video termina iluminado y empieza en negro: un fundido a negro al final suaviza el bucle.
  const [cierre, setCierre] = useState(false)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (pausado) {
      v.pause()
      if (v.currentTime === 0) v.currentTime = 4 // el primer cuadro es casi negro
      return
    }
    // Solo un bloqueo real del navegador apaga el video; un AbortError (pausa, recarga en caliente) no.
    v.play().catch((e: DOMException) => e.name === 'NotAllowedError' && setVid(false))
  }, [vid, pausado])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }

  const fade = Math.max(0, 1 - y / 520)
  // Con movimiento reducido el fondo y el texto no se desplazan.
  const mover = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1

  return (
    // El alto deja asomar el título y la imagen de Categorías en la primera pantalla.
    <section ref={ref} onMouseMove={onMove} className="relative -mt-16 h-[clamp(580px,calc(100svh-180px),620px)] overflow-hidden max-[359px]:h-[632px] tablet:-mt-20 tablet:h-[clamp(600px,calc(100svh-200px),680px)] desktop:-mt-24 desktop:h-[clamp(540px,calc(100svh-180px),760px)]">
      {/* Se recorta 2 px antes del borde: con zoom, el video dejaba una línea bajo el degradado. */}
      <div className="absolute inset-x-0 bottom-0.5 top-0 overflow-hidden">
      <div className="absolute inset-0 will-change-transform" style={{ transform: `translate3d(${m.x * -14 * mover}px, ${(y * 0.38 + m.y * -10) * mover}px, 0) scale(1.08)` }}>
        <img src={hero} alt="" className="size-full object-cover" />
        {vid && (
          <>
          <video
            ref={videoRef}
            src={heroVideo}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onTimeUpdate={(e) => setCierre(e.currentTarget.duration - e.currentTarget.currentTime < 0.8)}
            onError={() => setVid(false)}
            className="absolute inset-0 size-full object-cover"
          />
          <div className={`absolute inset-0 bg-canvas transition-opacity duration-500 ${cierre && !pausado ? 'opacity-100' : 'opacity-0'}`} />
          </>
        )}
      </div>
      </div>
      <div
        className="pointer-events-none absolute left-1/2 -ml-[380px] h-[440px] w-[760px] rounded-full bg-[var(--color-ds-background-acent-tertiary-opacity)] blur-[70px]"
        style={{ top: 90, transform: `translate3d(${m.x * 40 * mover}px, ${(m.y * 30 + y * 0.15) * mover}px, 0)` }}
      />
      <div className="absolute inset-0 -bottom-1 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_32%,transparent)_0%,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_56%,transparent)_52%,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_98%,transparent)_100%)] desktop:bg-[radial-gradient(ellipse_44%_52%_at_50%_50%,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_55%,transparent)_0%,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_40%,transparent)_55%,transparent_100%),linear-gradient(180deg,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_70%,transparent)_0%,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_20%,transparent)_26%,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_20%,transparent)_60%,var(--color-ds-primitives-color-primary-n01)_97%)]" />

      <div className="relative mx-auto h-full max-w-[1440px]">
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center px-canva pt-[104px] text-center tablet:pt-[150px] desktop:h-full desktop:justify-center desktop:pb-16 desktop:pt-24" style={{ opacity: fade, transform: `translateY(${y * 0.12 * mover}px)` }}>
        <h1 className="titulo-hero animate-fade-up text-balance">
          Todo lo que eleva tu ritmo,
          <br />
          en un solo lugar.
        </h1>
        <p className="animate-fade-up mt-4 min-h-[48px] max-w-[640px] text-[16px] font-light leading-[24px] tablet:mt-5 tablet:min-h-[52px] desktop:min-h-0 tablet:text-[18px] tablet:leading-[26px] text-sub">
          Tecnología, diseño industrial y hogar moderno, elegidos para tu día a día.
        </p>
        {/* Reserva el lugar del buscador, que vive en el encabezado y se ubica aquí mientras la página está arriba. */}
        <div id={BUSCADOR_HERO} className="mt-6 h-16 w-full max-w-[720px] tablet:mt-7" />
        <div className="mt-5 flex flex-col items-center gap-3 tablet:flex-row">
          <p id="hero-populares" className="text-[14px] font-light leading-5 text-sub">Popular ahora</p>
          <ChipGroup aria-labelledby="hero-populares" className="flex flex-wrap justify-center gap-2">
            {POPULARES.map((t) => <Chip key={t} icon={false} onClick={() => goToSearch(t)}>{t}</Chip>)}
          </ChipGroup>
        </div>
      </div>

      {/* Pie del hero: pausa del video a la izquierda, y al centro el botón que baja al contenido. */}
      <div className="absolute inset-x-canva bottom-4 grid grid-cols-[1fr_auto_1fr] items-center desktop:bottom-5" style={{ opacity: fade }}>
        <div className="flex items-center">
          {vid && (
            <Button variant="tertiary" size="xs" iconOnly touchTarget aria-label={pausado ? 'Reanudar el video' : 'Pausar el video'} onClick={() => setPausado((v) => !v)}>
              <Icon name={pausado ? 'play' : 'pause'} size={16} />
            </Button>
          )}
        </div>
        <Button variant="secondary" size="sm" iconOnly touchTarget aria-label="Ver más contenido" onClick={() => irA('universos')}>
          <Icon name="chevron-down" size={20} className="aviso-scroll" />
        </Button>
      </div>
      </div>
      <Dock />
    </section>
  )
}
