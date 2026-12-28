import { useEffect, useRef, useState } from 'react'
import { Button, Icon } from 'antonia-bookcase'
import audioStudioVideo from '../assets/audio-studio.mp4'
import setupLuzVideo from '../assets/setup-luz.mp4'
import ritualCafeVideo from '../assets/ritual-cafe.mp4'
import estiloUrbanoVideo from '../assets/estilo-urbano.mp4'
import objetosViajeVideo from '../assets/objetos-viaje.mp4'
import { universes } from '../data/catalog'
import { hrefCategoria, hrefSubcategoria, subcategoriasDe } from '../data/home'
import { searchHref } from '../router'
import { DESKTOP, useMedia } from '../useMedia'

type Universo = (typeof universes)[number]

// Sin video con movimiento reducido o ahorro de datos: queda la foto y el archivo no se pide.
const canPlayVideo = () => {
  if (typeof window === 'undefined') return false
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !saveData
}

const videos: Record<string, string> = {
  'Audio Studio': audioStudioVideo,
  'Setup & Luz': setupLuzVideo,
  'Ritual Café': ritualCafeVideo,
  'Estilo Urbano': estiloUrbanoVideo,
  'Objetos & Viaje': objetosViajeVideo,
}

function Enlaces({ u }: { u: Universo }) {
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label={`Subcategorías de ${u.name}`}>
      {subcategoriasDe(u.category).map((s) => (
        <li key={s.nombre}>
          <Button variant="secondary" size="xs" href={hrefSubcategoria(s)} className="!min-h-11">{s.nombre}</Button>
        </li>
      ))}
      <li>
        <Button variant="tertiary" size="xs" href={hrefCategoria(u)} aria-label={`Ver todo en ${u.name}`} className="!min-h-11">Ver todo</Button>
      </li>
    </ul>
  )
}

/** Imagen fija de escritorio: las cinco apiladas con fundido; solo se reproduce el video activo y a la vista. */
function Escaparate({ activa }: { activa: number }) {
  const [conVideo] = useState(canPlayVideo)
  const [pausado, setPausado] = useState(false)
  const [visible, setVisible] = useState(false)
  const marco = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(marco.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return
      if (i === activa && visible && !pausado) v.play().catch(() => {})
      else v.pause()
    })
  }, [activa, visible, pausado])

  return (
    <div ref={marco} className="sticky top-28 h-(--alto-imagen) overflow-hidden rounded-[24px] bg-card">
      {universes.map((u, i) => (
        <div key={u.name} className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${i === activa ? 'opacity-100' : 'opacity-0'}`}>
          <img src={u.image} alt="" className="size-full object-cover" />
          {conVideo && (
            <video
              ref={(v) => { refs.current[i] = v }}
              src={videos[u.name]}
              muted
              playsInline
              loop
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
          )}
        </div>
      ))}
      {conVideo && (
        <div className="absolute bottom-4 left-4">
          <Button variant="secondary" size="xs" iconOnly aria-label={pausado ? 'Reanudar el video de la categoría' : 'Pausar el video de la categoría'} className="!size-11" onClick={() => setPausado((v) => !v)}>
            <Icon name={pausado ? 'play' : 'pause'} size={16} />
          </Button>
        </div>
      )}
    </div>
  )
}

/** Escritorio: la imagen queda fija y el texto avanza con el scroll. La activa es la que cruza el centro de la imagen. */
function Recorrido() {
  const [activa, setActiva] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    let io: IntersectionObserver
    const observar = () => {
      io?.disconnect()
      const alto = window.innerHeight
      // Mismas medidas que la imagen: fija a 112 px y de hasta 720 px de alto.
      const linea = Math.round(112 + Math.min(720, alto - 208) / 2)
      io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) if (e.isIntersecting) setActiva(items.current.indexOf(e.target as HTMLLIElement))
        },
        // `root: document` mide contra esta ventana aunque la página vaya dentro de un iframe.
        { root: document, rootMargin: `-${linea}px 0px -${Math.max(0, alto - linea - 1)}px 0px` },
      )
      items.current.forEach((li) => li && io.observe(li))
    }
    observar()
    window.addEventListener('resize', observar)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', observar)
    }
  }, [])

  return (
    // El relleno de la lista centra la primera y la última frente a la imagen: cada una tiene su turno completo.
    <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] items-start gap-10 [--alto-imagen:min(720px,calc(100svh-208px))] [--alto-item:clamp(260px,34svh,320px)] wide:gap-16">
      <Escaparate activa={activa} />
      <ul className="py-[calc((var(--alto-imagen)-var(--alto-item))/2)]">
        {universes.map((u, i) => (
          <li
            key={u.name}
            ref={(li) => { items.current[i] = li }}
            onFocus={() => setActiva(i)}
            aria-current={i === activa ? 'true' : undefined}
            className="flex min-h-(--alto-item) flex-col justify-center gap-4"
          >
            <div className={`transition-colors duration-300 motion-reduce:transition-none ${i === activa ? 'text-white' : 'text-white/55'}`}>
              <h3 className="text-[32px] font-medium leading-[38px] tracking-[-0.5px] wide:text-[44px] wide:leading-[50px] wide:tracking-[-0.8px]">{u.name}</h3>
              <p className="mt-1 text-[14px] leading-5">{u.count} piezas</p>
            </div>
            <Enlaces u={u} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Móvil y tablet: sin sticky; una tarjeta por categoría con la foto y sus enlaces. En tablet, 1 + 2 + 2. */
function Lista() {
  return (
    <ul className="grid gap-6 tablet:grid-cols-2 tablet:gap-x-4 tablet:gap-y-8">
      {universes.map((u, i) => (
        <li key={u.name} className={`flex min-w-0 flex-col gap-3 ${i === 0 ? 'tablet:col-span-2' : ''}`}>
          <a href={hrefCategoria(u)} className={`relative block h-[152px] overflow-hidden rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${i === 0 ? 'tablet:h-[240px]' : 'tablet:h-[200px]'}`}>
            <img src={u.image} alt="" loading={i ? 'lazy' : undefined} className="size-full object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_30%,#000000d9_100%)]" />
            <span className="absolute inset-x-4 bottom-3">
              <h3 className="text-[20px] font-medium leading-[26px] tracking-[-0.3px] text-white">{u.name}</h3>
              <span className="block text-[12px] leading-5 text-sub">{u.count} piezas</span>
            </span>
          </a>
          <Enlaces u={u} />
        </li>
      ))}
    </ul>
  )
}

export function Universos() {
  const escritorio = useMedia(DESKTOP)
  // Sin `reveal`: su transform rompe el sticky y ocultaría lo que debe asomarse bajo el hero.
  return (
    <section id="universos" className="mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-4 px-canva pb-8 pt-6 tablet:gap-6 desktop:scroll-mt-24 desktop:pb-14">
      {/* Mismo diseño que SectionHeader, con un destino real en el enlace. */}
      <div className="flex flex-col items-start gap-1 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-6">
        <h2 className="text-[24px] font-medium leading-[32px] tracking-[-0.3px] tablet:text-[32px] tablet:leading-[36px] tablet:tracking-[-0.5px] desktop:text-[36px] desktop:leading-[44px]">Explora por categoría</h2>
        <div className="flex shrink-0 items-center tablet:h-12">
          <Button variant="tertiary" size="sm" href={searchHref('')} className="!min-h-11">Ver todos los productos</Button>
        </div>
      </div>
      {escritorio ? <Recorrido /> : <Lista />}
    </section>
  )
}
