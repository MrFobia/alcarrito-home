import { Button } from 'antonia-bookcase'
import { allProducts, type Product } from '../../data/catalog'
import { idsRelacionados } from '../../data/ficha/relacionados'
import { useCart } from '../../cart'
import { ProductCard } from '../ProductCard'
import { useReveal } from '../useReveal'

/**
 * Sección 08 · Productos relacionados (Figma 3328:1413, 1440×668): grilla asimétrica 1+3, una tarjeta de 520×404 y a
 * su derecha, en 792 px, dos de 388×194 y una de 792×194. El dock flotante (3328:1514) es de otra sección.
 */
export function Relacionados({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const { notify } = useCart()
  const [grande, a, b, ancha] = idsRelacionados(product).map((id) => allProducts[id])

  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-10 px-14 pb-16 pt-[26px]">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-medium uppercase leading-[22px] text-[#9ca3af]">Sigue explorando</span>
          <h2 className="text-[28px] font-semibold leading-9 text-ink">Productos relacionados</h2>
        </div>
        <div className="flex h-12 items-center">
          <Button variant="tertiary" size="sm" onClick={() => notify('Pronto verás más productos similares')}>Ver más similares</Button>
        </div>
      </div>
      <div className="flex gap-4">
        <ProductCard product={grande} height={404} className="w-[520px] shrink-0" />
        <div className="grid w-[792px] shrink-0 grid-cols-2 gap-4">
          <ProductCard product={a} height={194} />
          <ProductCard product={b} height={194} />
          <ProductCard product={ancha} height={194} className="col-span-2" />
        </div>
      </div>
    </section>
  )
}
