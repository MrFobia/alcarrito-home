import { useEffect, useRef, useState } from 'react'
import { Card } from 'antonia-bookcase'
import audioStudioVideo from '../assets/audio-studio.mp4'
import setupLuzVideo from '../assets/setup-luz.mp4'
import ritualCafeVideo from '../assets/ritual-cafe.mp4'
import estiloUrbanoVideo from '../assets/estilo-urbano.mp4'
import objetosViajeVideo from '../assets/objetos-viaje.mp4'
import { universes } from '../data/catalog'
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
function VideoUniverse({ u, video, onPick }: { u: (typeof universes)[number]; video: string; onPick: () => void }) {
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
      className={`group block cursor-pointer rounded-[24px] text-left transition-[transform,box-shadow] duration-300 ease-out ${
        active ? '-translate-y-1 shadow-[0_12px_28px_rgba(0,0,0,0.28)]' : ''
      }`}
    >
      <Card variant="photo" contrast="on-card" interactive src={u.image} className="h-[340px]">
        {enabled && (
          <span aria-hidden className="pointer-events-none absolute -bottom-6 -left-6 -right-6 -z-[5] block h-[340px] overflow-hidden rounded-[24px]">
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
        <p className={`text-[20px] font-medium leading-[26px] tracking-[-0.3px] text-white transition-transform duration-300 ease-out ${active ? 'translate-x-1' : ''}`}>{u.name}</p>
        <p className="text-[12px] leading-5 text-sub">{u.count} piezas</p>
      </Card>
    </button>
  )
}

/** Card Universo de Figma (3183:1643): foto a sangre de 252×340, degradado a #1d1c1c desde el 65 % y texto con 24 px de margen. */
export function Universos({ onPick }: { onPick: (c: string) => void }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="universos" ref={ref} className="reveal mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-7 px-14 pb-14 pt-16">
      <SectionHeader title="Explora por universo" link="Ver todas las categorías" />
      <div className="grid grid-cols-5 gap-[17px]">
        {universes.map((u) => (
          <VideoUniverse key={u.name} u={u} video={videos[u.name]} onPick={() => onPick(u.category)} />
        ))}
      </div>
    </section>
  )
}
