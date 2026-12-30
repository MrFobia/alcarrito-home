import { useEffect, useRef, useState } from 'react'
import { Button, Card, Icon } from 'antonia-bookcase'
import audioStudioVideo from '../assets/audio-studio.mp4'
import setupLuzVideo from '../assets/setup-luz.mp4'
import ritualCafeVideo from '../assets/ritual-cafe.mp4'
import estiloUrbanoVideo from '../assets/estilo-urbano.mp4'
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
  Tecnología: audioStudioVideo,
  Electrodomésticos: ritualCafeVideo,
  'Hogar y Muebles': setupLuzVideo,
  Hombre: estiloUrbanoVideo,
}

function Enlaces({ u }: { u: Universo }) {
  return (
    <ul className="mov-enlaces flex flex-wrap items-center gap-2" aria-label={`Subcategorías de ${u.name}`}>
      {subcategoriasDe(u.category).map((s) => (
        <li key={s.nombre}>
          <Button variant="secondary" size="sm" href={hrefSubcategoria(s)}>{s.nombre}</Button>
        </li>
      ))}
      <li>
        <Button variant="tertiary" size="sm" href={hrefCategoria(u)} aria-label={`Ver todo en ${u.name}`}>Ver todo</Button>
      </li>
    </ul>
  )
}

/** Imagen fija de escritorio: las 15 categorías apiladas con fundido; solo se reproduce el video activo si existe. */
function Escaparate({ activa }: { activa: number }) {
  const [conVideo] = useState(canPlayVideo)
  const [pausado, setPausado] = useState(false)
  const [visible, setVisible] = useState(false)
  const marco = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLVideoElement | null)[]>([])
  const activaTieneVideo = Boolean(conVideo && videos[universes[activa]?.name])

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
    <div ref={marco} className="sticky top-28 h-(--alto-imagen) overflow-hidden rounded-[var(--ds-responsive-radius-container-on-canva)] bg-card">
      {universes.map((u, i) => {
        const videoSrc = videos[u.name]
        return (
          <div key={u.name} className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${i === activa ? 'opacity-100' : 'opacity-0'}`}>
            <img src={u.image} alt="" className="size-full object-cover" />
            {conVideo && videoSrc && (
              <video
                ref={(v) => { refs.current[i] = v }}
                src={videoSrc}
                muted
                playsInline
                loop
                preload="none"
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover"
              />
            )}
          </div>
        )
      })}
      {activaTieneVideo && (
        <div className="absolute bottom-4 left-4">
          <Button variant="secondary" size="xs" iconOnly touchTarget aria-label={pausado ? 'Reanudar el video de la categoría' : 'Pausar el video de la categoría'} onClick={() => setPausado((v) => !v)}>
            <Icon name={pausado ? 'play' : 'pause'} size={16} />
          </Button>
        </div>
      )}
    </div>
  )
}

/** Escritorio: la imagen queda fija a la izquierda y las 15 categorías avanzan con scroll, hover o foco. */
function Recorrido() {
  const [activa, setActiva] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])
  // Los enlaces de la primera fila ya están a la vista al cargar: solo entran animados después del primer cambio.
  const [movido, setMovido] = useState(false)
  if (activa !== 0 && !movido) setMovido(true)

  useEffect(() => {
    let io: IntersectionObserver
    const observar = () => {
      io?.disconnect()
      const alto = window.innerHeight
      const linea = Math.round(112 + Math.min(640, alto - 208) / 2)
      io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) if (e.isIntersecting) setActiva(items.current.indexOf(e.target as HTMLLIElement))
        },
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
    <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start gap-10 [--alto-imagen:min(640px,calc(100svh-180px))] wide:gap-16">
      <Escaparate activa={activa} />
      <ul className="mov-filas flex flex-col divide-y divide-line" data-movido={movido || undefined}>
        {universes.map((u, i) => {
          const esActiva = i === activa
          return (
            <li
              key={u.name}
              ref={(li) => { items.current[i] = li }}
              onMouseEnter={() => setActiva(i)}
              onFocus={() => setActiva(i)}
              aria-current={esActiva ? 'true' : undefined}
              className="flex flex-col justify-center gap-3 py-4 transition-colors"
            >
              <div className={`flex items-baseline justify-between gap-4 transition-colors duration-300 motion-reduce:transition-none ${esActiva ? 'text-ink' : 'text-apoyo hover:text-ink'}`}>
                <a
                  href={hrefCategoria(u)}
                  className="titulo-bloque text-current no-underline"
                >
                  {u.name}
                </a>
                <span className="shrink-0 text-[14px] font-light leading-5 tabular-nums">{u.count} piezas</span>
              </div>
              {esActiva && <Enlaces u={u} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Móvil y tablet: cuadrícula limpia de las 15 categorías (2 col móvil, 3 col tablet). */
function Lista() {
  return (
    <ul className="grid grid-cols-2 gap-4 tablet:grid-cols-3 tablet:gap-x-4 tablet:gap-y-6">
      {universes.map((u) => (
        <li key={u.name} className="min-w-0">
          <a href={hrefCategoria(u)} className="mov-uni block rounded-[var(--ds-responsive-radius-container-on-canva)] text-ink no-underline">
            <Card variant="photo" interactive src={u.image} className="h-[148px] tablet:h-[180px]">
              {/* El velo de la Card empieza muy abajo: este lo refuerza detrás del texto para que se lea sobre fotos claras. */}
              <div className="-m-oncard bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--color-ds-primitives-color-primary-n01)_64%,transparent)_40%)] p-oncard pt-8">
                <h3 className="m-0 hyphens-auto break-words text-[16px] font-semibold leading-[20px] tablet:text-[18px] tablet:leading-[22px]">{u.name}</h3>
                <span className="block text-[12px] font-light leading-4 text-sub">{u.count} piezas</span>
              </div>
            </Card>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Universos() {
  const escritorio = useMedia(DESKTOP)
  // Sin `reveal`: su transform rompe el sticky y ocultaría lo que debe asomarse bajo el hero.
  return (
    <section id="universos" className="mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-4 px-canva py-8 tablet:gap-6 desktop:scroll-mt-24 desktop:py-14">
      {/* Título a la izquierda y enlace a la derecha. */}
      <div className="flex flex-col items-start gap-1 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-6">
        <h2 className="titulo-seccion">Explora por categoría</h2>
        <div className="flex shrink-0 items-center tablet:h-12">
          <Button variant="tertiary" size="sm" href={searchHref('')}>Ver todos los productos</Button>
        </div>
      </div>
      {escritorio ? <Recorrido /> : <Lista />}
    </section>
  )
}
