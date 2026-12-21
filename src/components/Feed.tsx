import { products } from '../data/catalog'
import { ProductCard } from './ProductCard'
import { SectionHeader } from './ui'
import { useReveal } from './useReveal'

const P = products

/** Sección 05 · Descubrimiento (Figma 3137:2589): masonry de 3 columnas 429 / 430 / 429 con 20 px de separación. */
export function FeedDescubrimiento() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-7 px-14 pb-14 pt-14">
      <SectionHeader eyebrow="05 · DESCUBRIMIENTO ORGÁNICO" title="Lo nuevo para tu espacio y rutina" link="Explorar feed completo" />
      <div className="grid grid-cols-[429fr_430fr_429fr] gap-5">
        <div className="flex flex-col gap-5">
          <ProductCard product={P.termo} height={560} />
          <ProductCard product={P.libreta} height={240} />
        </div>
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-5">
            <ProductCard product={P.parlante} height={240} small />
            <ProductCard product={P.camara} height={240} small />
          </div>
          <ProductCard product={P.tenis} height={560} />
        </div>
        <div className="flex flex-col gap-5">
          <ProductCard product={P.reloj} height={380} />
          <ProductCard product={P.difusor} height={420} />
        </div>
      </div>
    </section>
  )
}

/** Segunda sección 05 (Figma 3426:131453): el mismo masonry en espejo, sin encabezado. */
export function FeedEspejo() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="feed" ref={ref} className="reveal mx-auto max-w-[1440px] scroll-mt-32 p-14">
      <div className="grid grid-cols-[429fr_430fr_429fr] gap-5">
        <div className="flex flex-col gap-5">
          <ProductCard product={P.reloj} height={380} />
          <ProductCard product={P.difusor} height={420} />
        </div>
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-5">
            <ProductCard product={P.parlante} height={240} small />
            <ProductCard product={P.camara} height={240} small />
          </div>
          <ProductCard product={P.tenis} height={560} />
        </div>
        <div className="flex flex-col gap-5">
          <ProductCard product={P.termo} height={560} />
          <ProductCard product={P.libreta} height={240} />
        </div>
      </div>
    </section>
  )
}
