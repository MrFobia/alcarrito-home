import { useEffect, useRef, useState } from 'react'
import { Card } from 'antonia-bookcase'
import audioStudioVideo from '../assets/audio-studio.mp4'
import setupLuzVideo from '../assets/setup-luz.mp4'
import ritualCafeVideo from '../assets/ritual-cafe.mp4'
import estiloUrbanoVideo from '../assets/estilo-urbano.mp4'
import objetosViajeVideo from '../assets/objetos-viaje.mp4'
import { universes } from '../data/catalog'
import { goToSearch } from '../router'
import { SectionHeader } from './ui'
import { useReveal } from './useReveal'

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

/** Card Universo con video al pasar el mouse o enfocar. Capas: foto (Card) < video < degradado < texto. */
function VideoUniverse({ u, video, onPick, className }: { u: (typeof universes)[number]; video: string; onPick: () => void; className: string }) {
  const [enabled] = useState(canPlayVideo)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)
  const active = enabled && (hover || focus)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (active) v.play().catch(() => {})
    else {
      v.pause()
      v.currentTime = 0
    }
  }, [active])

  return (
    <button
      onClick={onPick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => setFocus(e.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFocus(false)}
      className={`group block h-[220px] w-full cursor-pointer tablet:h-[280px] wide:h-[340px] rounded-[24px] text-left transition-[transform,box-shadow] duration-300 ease-out ${
        active ? '-translate-y-1 shadow-[0_12px_28px_rgba(0,0,0,0.28)]' : ''
      } ${className}`}
    >
      <Card variant="photo" contrast="on-card" interactive src={u.image} className="!h-full">
        {enabled && (
          <span aria-hidden className="pointer-events-none absolute -bottom-oncard -left-oncard -right-oncard -z-[5] block h-[220px] tablet:h-[280px] wide:h-[340px] overflow-hidden rounded-[24px]">
            <video
              ref={ref}
              src={video}
              poster={u.image}
              muted
              playsInline
              loop
              preload="metadata"
              aria-hidden
              className={`block size-full object-cover transition-[opacity,transform] duration-300 ease-out ${active ? 'scale-105 opacity-100' : 'scale-100 opacity-0'}`}
            />
            <span className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(29,28,28,0.1)_65%,#1d1c1c_100%)]" />
          </span>
        )}
        <p className={`text-[18px] font-medium leading-[22px] tracking-[-0.3px] text-white tablet:text-[20px] tablet:leading-[26px] transition-transform duration-300 ease-out ${active ? 'translate-x-1' : ''}`}>{u.name}</p>
        <p className="text-[12px] leading-5 text-sub">{u.count} piezas</p>
      </Card>
    </button>
  )
}

/** Card Universo de Figma (3183:1643): foto a sangre de 252×340, degradado a #1d1c1c desde el 65 % y texto con 24 px de margen.
 * Tablet: 3 + 2 en las 6 columnas. Móvil: la primera a todo el ancho y las demás de a dos. */
export function Universos() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="universos" ref={ref} className="reveal mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-5 px-canva pb-8 pt-10 tablet:gap-7 desktop:pb-14 desktop:pt-16">
      <SectionHeader title="Explora por universo" link="Ver todas las categorías" />
      <div className="grid grid-cols-2 gap-4 tablet:grid-cols-6 wide:grid-cols-5 wide:gap-[17px]">
        {universes.map((u, i) => (
          <VideoUniverse
            key={u.name}
            className={`${i === 0 ? 'col-span-2' : ''} ${i < 3 ? 'tablet:col-span-2' : 'tablet:col-span-3'} wide:col-span-1`}
            u={u} video={videos[u.name]} onPick={() => goToSearch('', u.category)} />
        ))}
      </div>
    </section>
  )
}
