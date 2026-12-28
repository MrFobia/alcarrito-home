import type { CSSProperties } from 'react'
import { Avatar, Button, Card, NumberRating } from 'antonia-bookcase'
import { allProducts, type Product } from '../../data/catalog'
import { datosMasDeTienda } from '../../data/ficha/tienda'
import { useCart } from '../../cart'
import { ProductCard } from '../ProductCard'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'

/**
 * Sección 07 · Más de <tienda> (Figma 3328:1272, 1440×560): tarjeta de la tienda (428×404) y 3 productos (284×404).
 * La tienda conserva su proporción (428 de 1328) y los productos se reparten el resto. En tablet la tienda va arriba.
 */
export function MasDeTienda({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const { notify } = useCart()
  const { tienda, foto, logo, productos } = datosMasDeTienda(product)
  const visitar = () => notify(`La página de ${tienda.name} estará disponible pronto`)

  return (
    <section ref={ref} className="reveal flex flex-col gap-5 px-canva py-8 tablet:gap-6 desktop:py-10">
      <TituloFicha>Más de {tienda.name}</TituloFicha>
      <div className="flex flex-col gap-4 tablet:flex-row tablet:flex-wrap wide:flex-nowrap">
        {/* La foto va arriba y el texto sobre la superficie de la card: encima de una foto clara no se leía. */}
        <Card variant="image" contrast="on-canva" src={foto} style={{ '--card-photo-h': '148px' } as CSSProperties} className="shrink-0 wide:min-h-[404px] wide:!w-auto wide:flex-[0_0_calc(100%*428/1328)]">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              {logo ? <Avatar variant="photo" size="md" src={logo} /> : <Avatar variant="initials" size="md" name={tienda.name} />}
              <NumberRating value={tienda.rating} />
            </div>
            <p className="titulo-item text-ink">{tienda.name} · {tienda.tagline}</p>
            <p className="text-[16px] font-light leading-6 text-body">{tienda.detail}</p>
            <Button variant="secondary" contrast="high" size="sm" onClick={visitar}>Visitar tienda</Button>
          </div>
        </Card>
        {productos.map((id) => (
          <ProductCard key={id} product={allProducts[id]} height={404} tabletHeight={340} className="tablet:flex-1" />
        ))}
      </div>
    </section>
  )
}
