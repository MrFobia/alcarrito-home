import { useEffect, useState } from 'react'
import { Button, Card } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { conoce } from '../../data/ficha/conoce'
import { useCart } from '../../cart'
import { useReveal } from '../useReveal'
import textura from '../../assets/ficha/conoce/textura-line-2.svg'
import divisor from '../../assets/ficha/conoce/divisor.svg'

/** Divisor de 0,5 px de Figma: no ocupa alto, la línea queda centrada en una caja de 0. */
function Divisor() {
  return (
    <div aria-hidden="true" className="relative h-0 w-full shrink-0">
      <img src={divisor} alt="" className="absolute inset-x-0 -top-[0.25px] block h-[0.5px] w-full max-w-none" />
    </div>
  )
}

/**
 * Sección 02 · Conoce la cámara (Figma 3307:2096): lista de capítulos seleccionable y showcase con la foto y el Info Glass
 * del capítulo activo. Solo se pinta si el producto tiene datos.
 */
export function ConoceProducto({ product }: { product: Product }) {
  const datos = conoce[product.id]
  const { notify } = useCart()
  const ref = useReveal<HTMLElement>()
  const [activo, setActivo] = useState(0)

  // Precarga las fotos de los demás capítulos para que el cambio no parpadee.
  useEffect(() => {
    datos?.capitulos.forEach((c) => {
      new Image().src = c.imagen
    })
  }, [datos])

  if (!datos) return null
  const cap = datos.capitulos[activo]

  return (
    <section ref={ref} id="conoce-producto" aria-label="Conoce el producto" className="reveal scroll-mt-24 relative mx-auto grid max-w-[1440px] items-start gap-6 overflow-hidden px-canva py-8 desktop:min-h-[584px] desktop:grid-cols-[544fr_728fr] desktop:gap-14 desktop:py-14">
      <img src={textura} alt="" aria-hidden="true" className="pointer-events-none absolute left-[-60px] top-0 h-[620px] w-[1560px] max-w-none opacity-[0.08]" />

      <div className="relative flex min-w-0 flex-col gap-[18px] desktop:pt-4">
        <p className="text-[11px] font-semibold leading-5 tracking-[0.1em] text-[#9ca3af]">{datos.eyebrow}</p>
        <ol className="flex flex-col gap-[18px]">
          {datos.capitulos.map((c, i) => {
            const on = i === activo
            const n = String(i + 1).padStart(2, '0')
            return (
              <li key={c.id} className="flex flex-col gap-[14px]">
                {i > 0 && <Divisor />}
                <div className={on ? 'flex flex-col items-start gap-[10px]' : ''}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActivo(i)}
                    className={`block cursor-pointer text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent ${
                      on ? 'text-[24px] font-medium leading-[32px] text-white tablet:text-[30px] tablet:leading-[39px]' : 'text-[18px] font-normal leading-[26px] tablet:text-[20px] text-[#737d8f] transition-colors hover:text-[#c7ccd6]'
                    }`}
                  >
                    {n} / {c.titulo}
                  </button>
                  {on && (
                    <Button variant="tertiary" size="xs" onClick={() => notify('El demo en vivo estará disponible pronto')}>
                      {c.demo}
                    </Button>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <Card variant="photo" contrast="on-card" interactive veil={false} src={cap.imagen} alt={cap.alt} className="relative !h-[300px] !w-full bg-[#0f1217] tablet:!h-[472px]">
        <div key={cap.id} className="glass-sm flex w-fit flex-col gap-[2px] rounded-2xl px-4 py-[10px]" aria-live="polite">
          <p className="text-[11px] font-medium leading-5 text-[#9ca3af]">{cap.etiqueta}</p>
          <p className="text-[14px] font-semibold leading-5 text-[#fefefe]">{cap.texto}</p>
        </div>
      </Card>
    </section>
  )
}
