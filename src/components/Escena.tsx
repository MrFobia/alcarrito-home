import { useEffect, useRef, useState } from 'react'
import { Button, Card, Chip, ChipGroup, NumberRating } from 'antonia-bookcase'
import { formatCOP, products, type Product } from '../data/catalog'
import { useCart } from '../cart'
import { goToProduct } from '../router'
import { useReveal } from './useReveal'
import { LIENZO, useMedia } from '../useMedia'
import escena from '../assets/escena/escena-escritorio.jpg'
import hotspot from '../assets/escena/hotspot.svg'
import hotspotActivo from '../assets/escena/hotspot-activo.svg'
import guiaLampara from '../assets/escena/guia-lampara.svg'

/**
 * Posiciones en px sobre la card de 1328×486 (Figma 3460:12066). La lámpara usa las de Figma (punto, guía y popover);
 * parlante y dial solo tienen en Figma el punto y la mini etiqueta, así que su popover sigue el mismo patrón.
 */
type Pieza = {
  product: Product
  store: string
  spot: { x: number; y: number }
  tag: { x: number; y: number }
  pop: { x: number; y: number }
  /** Guía punteada en L: sube desde el punto hasta `y` y sigue en horizontal hasta `x` (sin `x`, solo sube). */
  lead?: { y: number; x?: number }
}

const piezas: Pieza[] = [
  {
    product: products.parlanteAtelier,
    store: 'Sonido Andino · En stock hoy',
    spot: { x: 259, y: 295 },
    tag: { x: 190, y: 242 },
    pop: { x: 114, y: 100 },
    lead: { y: 222 },
  },
  {
    product: products.lampara,
    store: 'Homie Studio · En stock hoy',
    spot: { x: 423, y: 246 },
    tag: { x: 349, y: 193 },
    pop: { x: 562, y: 80 },
  },
  {
    product: products.dialTermo,
    store: 'Homie Studio · En stock hoy',
    spot: { x: 939, y: 321 },
    tag: { x: 900, y: 242 },
    pop: { x: 990, y: 80 },
    lead: { y: 141, x: 990 },
  },
]

const glass = 'border border-solid shadow-[0_12px_28px_#00000066] backdrop-blur-[12px]'

/** Tienda, calificación, nombre, precio y acciones de una pieza. */
function Compra({ pieza: { product: p, store } }: { pieza: Pieza }) {
  const { add } = useCart()
  return (
    <>
      <div className="flex h-5 items-center justify-between">
        <span className="text-[11px] font-medium leading-5 text-[#e3c28c]">{store}</span>
        <NumberRating value={p.rating} />
      </div>
      <p className="text-[16px] font-semibold leading-5 text-white">{p.name}</p>
      <div className="flex items-center justify-between">
        <span className="text-[17px] font-bold leading-5 text-white">{formatCOP(p.price)}</span>
        <div className="flex items-center gap-[6px]">
          <Button size="xs" onClick={() => add(p)}>Agregar</Button>
          <Button variant="tertiary" size="xs" onClick={() => goToProduct(p.id)}>Ver ficha</Button>
        </div>
      </div>
    </>
  )
}

/**
 * Escena para móvil y tablet: la foto conserva su alto y se desliza en horizontal; los chips nombran las piezas y llevan a
 * cada punto, y la compra va debajo de la foto, sin taparla.
 */
function EscenaDeslizable() {
  const [active, setActive] = useState(products.lampara.id)
  const scroller = useRef<HTMLDivElement>(null)
  const pieza = piezas.find((x) => x.product.id === active)!

  // Centra el punto activo. La foto mide 1328×486 en Figma: la escala sale de su ancho real.
  useEffect(() => {
    const el = scroller.current!
    const centrar = (behavior: ScrollBehavior) => {
      const escala = el.scrollWidth / 1328
      el.scrollTo({ left: (pieza.spot.x + 13) * escala - el.clientWidth / 2, behavior })
    }
    centrar(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')
    const on = () => centrar('instant')
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [pieza])

  return (
    <div className="flex flex-col gap-4">
      <ChipGroup aria-label="Piezas de la escena" selectionMode="single" value={[active]} onValueChange={(v) => v[0] && setActive(v[0])} className="flex flex-wrap gap-2">
        {piezas.map(({ product: p }) => (
          <Chip key={p.id} value={p.id} icon={false}>{p.name}</Chip>
        ))}
      </ChipGroup>
      <div ref={scroller} role="group" tabIndex={0} aria-label="Foto de la escena, se desliza en horizontal" className="overflow-x-auto overscroll-x-contain rounded-[24px] outline-offset-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-accent">
        <div className="relative aspect-[1328/486] h-[320px] tablet:h-[440px]">
          <img src={escena} alt="Escritorio con parlante, lámpara y termo" className="size-full max-w-none object-cover" />
          {piezas.map(({ product: p, spot }) => {
            const on = active === p.id
            return (
              <button
                key={p.id}
                type="button"
                aria-label={`Ver ${p.name}`}
                aria-pressed={on}
                onClick={() => setActive(p.id)}
                className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
                style={{ left: `${((spot.x + 13) / 1328) * 100}%`, top: `${((spot.y + 13) / 486) * 100}%` }}
              >
                <img src={on ? hotspotActivo : hotspot} alt="" width={on ? 32 : 26} height={on ? 32 : 26} />
              </button>
            )
          })}
        </div>
      </div>
      <div key={pieza.product.id} role="group" aria-label={pieza.product.name} className={`${glass} animate-fade-up flex flex-col gap-[10px] rounded-[18px] border-[#ffffff47] bg-[#0e1016b3] px-[18px] py-[14px]`}>
        <Compra pieza={pieza} />
      </div>
    </div>
  )
}

/** Sección 03 · Escena comprable a todo el ancho (Figma 3460:12030): escritorio con puntos que abren la compra rápida. */
export function Escena() {
  const ref = useReveal<HTMLElement>()
  const wide = useMedia(LIENZO)
  const [active, setActive] = useState<string | null>(products.lampara.id)

  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-5 overflow-x-clip px-canva pb-10 pt-8 tablet:gap-7 wide:gap-[52px] wide:pb-[84px]">
      <div className="flex flex-col items-start gap-4 tablet:flex-row tablet:items-end tablet:justify-between">
        <h2 className="text-balance pb-[2px] text-[24px] font-medium leading-[32px] tablet:text-[32px] tablet:leading-[44px] tracking-[-0.32px]">Un espacio curado. Cada objeto, a un clic.</h2>
        <Button variant="secondary" size="sm" href="#">Ver las 3 piezas</Button>
      </div>

      {!wide && <EscenaDeslizable />}
      {wide && <Card variant="photo" src={escena} interactive className="h-[486px] rounded-[24px]">
        {/* Capa de la escena: cubre la card entera (el slot de Photo va abajo, dentro del padding de 24). */}
        <div className="absolute -bottom-6 left-1/2 h-[486px] w-[1328px] -translate-x-1/2">
          <p className={`${glass} absolute left-12 top-[23px] rounded-full border-[#ffffff3d] bg-[#0e101694] px-[14px] py-[7px] text-[10px] font-semibold leading-5 tracking-[0.8px] text-[#ebf0f7]`}>
            ESCENA INTERACTIVA · TOCA CADA PUNTO PARA COMPRAR
          </p>

          {piezas.map((pieza) => {
            const { product: p, spot, tag, pop, lead } = pieza
            const on = active === p.id
            const size = on ? 32 : 26
            const cx = spot.x + 13
            const cy = spot.y + 13
            return (
              <div key={p.id}>
                {!on && (
                  <p
                    className={`${glass} pointer-events-none absolute flex gap-2 rounded-full border-[#ffffff38] bg-[#0e10169e] px-3 py-[6px] text-[11px] leading-5`}
                    style={{ left: tag.x, top: tag.y }}
                  >
                    <span className="font-medium text-[#ebf0f7]">{p.name}</span>
                    <span className="font-bold text-white">{formatCOP(p.price)}</span>
                  </p>
                )}

                {on && p.id === 'lampara' && <img src={guiaLampara} alt="" className="pointer-events-none absolute" style={{ left: 439, top: 154 }} width={123.625} height={108.625} />}
                {on && lead && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute border-l-[1.25px] border-dashed border-[#ED9C57bf]"
                    style={{ left: cx, top: lead.y, height: cy - lead.y }}
                  />
                )}
                {on && lead?.x !== undefined && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute border-t-[1.25px] border-dashed border-[#ED9C57bf]"
                    style={{ left: cx, top: lead.y, width: lead.x - cx }}
                  />
                )}

                <button
                  type="button"
                  aria-label={`${on ? 'Ocultar' : 'Ver'} ${p.name}`}
                  aria-expanded={on}
                  aria-controls={`pop-${p.id}`}
                  onClick={() => setActive(on ? null : p.id)}
                  className="absolute cursor-pointer rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{ left: cx - size / 2, top: cy - size / 2, width: size, height: size }}
                >
                  <img src={on ? hotspotActivo : hotspot} alt="" width={size} height={size} className="block" />
                </button>

                {on && (
                  <div
                    id={`pop-${p.id}`}
                    role="group"
                    aria-label={p.name}
                    className={`${glass} animate-fade-up absolute z-10 flex w-[316px] flex-col gap-[10px] rounded-[18px] border-[#ffffff47] bg-[#0e1016b3] px-[18px] py-[14px]`}
                    style={{ left: pop.x, top: pop.y }}
                  >
                    <Compra pieza={pieza} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>}
    </section>
  )
}
