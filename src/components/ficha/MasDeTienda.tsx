import { Avatar, Button, Card, NumberRating } from 'antonia-bookcase'
import { allProducts, type Product } from '../../data/catalog'
import { datosMasDeTienda } from '../../data/ficha/tienda'
import { useCart } from '../../cart'
import { ProductCard } from '../ProductCard'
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
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-5 px-canva py-8 tablet:gap-7 desktop:py-10">
      <div className="flex flex-col items-start gap-1 tablet:h-12 tablet:flex-row tablet:items-end tablet:justify-between">
        <h2 className="text-[24px] font-semibold leading-8 tablet:text-[28px] tablet:leading-9 text-ink">Más de {tienda.name}</h2>
        <div className="flex items-center tablet:h-12">
          <Button variant="tertiary" size="sm" onClick={visitar}>Visitar tienda</Button>
        </div>
      </div>
      <div className="flex flex-col gap-4 tablet:flex-row tablet:flex-wrap wide:flex-nowrap">
        <Card variant="photo" contrast="on-canva" interactive src={foto} className="!h-[360px] !w-full shrink-0 wide:!h-[404px] wide:!w-auto wide:flex-[0_0_calc(100%*428/1328)]">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <span className="relative">
                {logo ? <Avatar variant="photo" size="md" src={logo} /> : <Avatar variant="initials" size="md" name={tienda.name} />}
                <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full bg-brand" />
              </span>
              <NumberRating value={tienda.rating} />
            </div>
            <p className="text-[22px] font-medium leading-[30px] tracking-[-0.3px] text-white">{tienda.name} · {tienda.tagline}</p>
            <p className="text-[16px] font-light leading-[22px] text-sub">{tienda.detail}</p>
            <Button size="sm" onClick={visitar}>Visitar tienda oficial</Button>
          </div>
        </Card>
        {productos.map((id) => (
          <ProductCard key={id} product={allProducts[id]} height={404} tabletHeight={340} className="tablet:flex-1" />
        ))}
      </div>
    </section>
  )
}
