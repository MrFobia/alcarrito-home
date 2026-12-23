import { Button } from 'antonia-bookcase'
import { allProducts, type Product } from '../../data/catalog'
import { enGrilla, idsRelacionados } from '../../data/ficha/relacionados'
import { ProductCard } from '../ProductCard'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'

/**
 * Sección 08 · Productos relacionados: grilla asimétrica con una tarjeta grande, dos apiladas y una alta. Sale de la de
 * Figma (3328:1413), sin su tarjeta de 792×194, que recortaba el producto. Antes de 1280 px son tarjetas iguales.
 */
export function Relacionados({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const [grande, arriba, abajo, alta] = enGrilla(idsRelacionados(product)).map((id) => allProducts[id])

  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-5 px-canva pb-10 pt-6 tablet:gap-7 desktop:pb-16 desktop:pt-[26px]">
      <div className="flex flex-col items-start gap-1 tablet:flex-row tablet:items-end tablet:justify-between">
        <TituloFicha>Productos relacionados</TituloFicha>
        <div className="flex items-center">
          <Button variant="tertiary" size="sm" href="#feed">Ver más productos</Button>
        </div>
      </div>
      <div className="grid gap-4 tablet:grid-cols-2 wide:grid-cols-[1.3fr_1fr_1fr]">
        <ProductCard product={grande} height={560} tabletHeight={340} className="wide:row-span-2" />
        <ProductCard product={arriba} height={272} tabletHeight={340} />
        <ProductCard product={abajo} height={272} tabletHeight={340} className="wide:col-start-2" />
        <ProductCard product={alta} height={560} tabletHeight={340} className="wide:col-start-3 wide:row-span-2 wide:row-start-1" />
      </div>
    </section>
  )
}
