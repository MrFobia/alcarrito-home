import { Avatar, Button, Card, NumberRating } from 'antonia-bookcase'
import { allProducts, type Product } from '../../data/catalog'
import { datosMasDeTienda } from '../../data/ficha/tienda'
import { useCart } from '../../cart'
import { ProductCard } from '../ProductCard'
import { useReveal } from '../useReveal'

/** Sección 07 · Más de <tienda> (Figma 3328:1272, 1440×560): tarjeta de la tienda (428×404) y 3 productos (284×404). */
export function MasDeTienda({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const { notify } = useCart()
  const { tienda, foto, logo, productos } = datosMasDeTienda(product)
  const visitar = () => notify(`La página de ${tienda.name} estará disponible pronto`)

  return (
    <section ref={ref} className="reveal mx-auto flex max-w-[1440px] flex-col gap-7 px-14 py-10">
      <div className="flex h-12 items-end justify-between">
        <h2 className="text-[28px] font-semibold leading-9 text-ink">Más de {tienda.name}</h2>
        <div className="flex h-12 items-center">
          <Button variant="tertiary" size="sm" onClick={visitar}>Visitar tienda</Button>
        </div>
      </div>
      <div className="flex gap-4">
        <Card variant="photo" contrast="on-canva" interactive src={foto} className="!h-[404px] !w-[428px] shrink-0">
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
          // 3 productos a 284 px como en Figma; si la tienda tiene menos, se reparten el ancho.
          <ProductCard key={id} product={allProducts[id]} height={404} narrow={productos.length >= 3} className={productos.length >= 3 ? 'w-[284px] shrink-0' : 'min-w-0 flex-1'} />
        ))}
      </div>
    </section>
  )
}
