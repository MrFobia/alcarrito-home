import { products } from '../data/catalog'
import { ProductCard } from './ProductCard'
import { SectionHeader } from './ui'
import { useReveal } from './useReveal'

const P = products

/**
 * Sección 05 · Descubrimiento (Figma 3137:2589): masonry de 3 columnas 429 / 430 / 429 con 20 px de separación.
 * Tablet: 2 columnas y la tercera pasa abajo como fila de dos. Móvil: una columna.
 */
export function FeedDescubrimiento() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-5 px-canva pb-8 pt-8 tablet:gap-7 desktop:pb-14 desktop:pt-14">
      <SectionHeader title="Lo nuevo para tu espacio y rutina" link="Explorar feed completo" />
      <div className="grid gap-4 tablet:grid-cols-2 tablet:gap-5 wide:grid-cols-[429fr_430fr_429fr]">
        <div className="flex min-w-0 flex-col gap-4 tablet:gap-5">
          <ProductCard product={P.termo} height={560} />
          <ProductCard product={P.libreta} height={240} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 tablet:gap-5">
          <div className="grid grid-cols-2 gap-4 tablet:gap-5">
            <ProductCard product={P.parlante} height={240} small />
            <ProductCard product={P.camara} height={240} small />
          </div>
          <ProductCard product={P.tenis} height={560} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 tablet:col-span-2 tablet:grid tablet:grid-cols-2 tablet:gap-5 wide:col-span-1 wide:flex">
          <ProductCard product={P.reloj} height={380} tabletHeight={400} />
          <ProductCard product={P.difusor} height={420} tabletHeight={400} />
        </div>
      </div>
    </section>
  )
}

/** Segunda sección 05 (Figma 3426:131453): el mismo masonry en espejo, sin encabezado. */
export function FeedEspejo() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="feed" ref={ref} className="reveal mx-auto max-w-[1440px] scroll-mt-32 px-canva py-8 desktop:py-14">
      <div className="grid gap-4 tablet:grid-cols-2 tablet:gap-5 wide:grid-cols-[429fr_430fr_429fr]">
        <div className="flex min-w-0 flex-col gap-4 tablet:col-span-2 tablet:grid tablet:grid-cols-2 tablet:gap-5 wide:col-span-1 wide:flex">
          <ProductCard product={P.reloj} height={380} tabletHeight={400} />
          <ProductCard product={P.difusor} height={420} tabletHeight={400} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 tablet:gap-5">
          <div className="grid grid-cols-2 gap-4 tablet:gap-5">
            <ProductCard product={P.parlante} height={240} small />
            <ProductCard product={P.camara} height={240} small />
          </div>
          <ProductCard product={P.tenis} height={560} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 tablet:gap-5">
          <ProductCard product={P.termo} height={560} />
          <ProductCard product={P.libreta} height={240} />
        </div>
      </div>
    </section>
  )
}
