import { useState } from 'react'
import { Button, Card, NumberRating } from 'antonia-bookcase'
import { formatCOP, products, type Product } from '../data/catalog'
import { useCart } from '../cart'
import { goToProduct } from '../router'
import { useReveal } from './useReveal'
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

/** Sección 03 · Escena comprable a todo el ancho (Figma 3460:12030): escritorio con puntos que abren la compra rápida. */
export function Escena() {
  const ref = useReveal<HTMLElement>()
  const { add } = useCart()
  const [active, setActive] = useState<string | null>(products.lampara.id)

  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-[52px] px-14 pb-[84px] pt-8">
      <div className="flex items-end justify-between">
        <h2 className="pb-[2px] text-[32px] font-medium leading-[44px] tracking-[-0.32px]">Un espacio curado. Cada objeto, a un clic.</h2>
        <Button variant="secondary" size="sm" href="#">Ver las 3 piezas</Button>
      </div>

      <Card variant="photo" src={escena} interactive className="h-[486px] rounded-[24px]">
        {/* Capa de la escena: cubre la card entera (el slot de Photo va abajo, dentro del padding de 24). */}
        <div className="absolute -bottom-6 -left-6 h-[486px] w-[1328px]">
          <p className={`${glass} absolute left-12 top-[23px] rounded-full border-[#ffffff3d] bg-[#0e101694] px-[14px] py-[7px] text-[10px] font-semibold leading-5 tracking-[0.8px] text-[#ebf0f7]`}>
            ESCENA INTERACTIVA · TOCA CADA PUNTO PARA COMPRAR
          </p>

          {piezas.map(({ product: p, store, spot, tag, pop, lead }) => {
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
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>
    </section>
  )
}
