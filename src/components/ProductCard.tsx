import type { CSSProperties } from 'react'
import { ProductCard as CardProducto } from 'antonia-bookcase'
import { formatCOP, lineKey, type Product } from '../data/catalog'
import { shortName } from '../data/ficha/productos'
import { useCart } from '../cart'
import { productHref } from '../router'
import { WIDE, useMedia } from '../useMedia'

type Props = { product: Product; height: number; /** Alto entre 768 y 1279 px, si la fila cambia. */ tabletHeight?: number; small?: boolean; className?: string }

/**
 * Product card de CAOS conectada al carrito y a los favoritos. Aquí solo se decide el alto que ocupa en cada cuadrícula y
 * qué datos caben: en las pequeñas (155 a 205 px de ancho) no va la descripción y, antes de 1280 px, tampoco la calificación.
 */
export function ProductCard({ product: p, height, tabletHeight = height, small, className = '' }: Props) {
  const { lines, add, setQty, favorites, toggleFav } = useCart()
  const wide = useMedia(WIDE)
  const fav = favorites.has(p.id)
  const key = lineKey(p)
  const cantidad = lines.find((l) => lineKey(l.product) === key)?.qty ?? 0
  const nombre = shortName[p.id] ?? p.name

  return (
    <CardProducto
      title={nombre}
      price={formatCOP(p.price)}
      description={small ? undefined : p.meta}
      rating={small && !wide ? undefined : p.rating}
      src={p.image}
      href={productHref(p.id)}
      quantity={cantidad}
      onQuantityChange={(n) => (cantidad === 0 ? add(p) : setQty(key, n))}
      addToCartText={wide || !small ? 'Agregar al carrito' : 'Agregar'}
      addToCartLabel={`Agregar al carrito: ${nombre}`}
      favorite={fav}
      favoriteLabel={`Guardar ${nombre} en favoritos`}
      onFavoriteChange={() => toggleFav(p.id)}
      style={{ '--pc-h': `${height}px`, '--pc-t': `${tabletHeight}px`, '--pc-m': `${small ? height : Math.min(400, Math.max(280, height))}px` } as CSSProperties}
      className={`pcard min-w-0 ${className}`}
    />
  )
}
