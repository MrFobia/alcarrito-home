import type { CSSProperties } from 'react'
import { Button, ButtonCorner, Card, NumberRating } from 'antonia-bookcase'
import { formatCOP, type Product } from '../data/catalog'
import { shortName } from '../data/ficha/productos'
import { useCart } from '../cart'
import { goToProduct } from '../router'
import { WIDE, useMedia } from '../useMedia'

type Props = { product: Product; height: number; /** Alto entre 768 y 1279 px, si la fila cambia. */ tabletHeight?: number; small?: boolean; className?: string }

/**
 * Card de producto de Figma (3137:2606 expandida, 3137:2684 en reposo). En reposo el Info Glass muestra solo nombre y
 * precio; con hover o foco dentro se extiende con la especificación, la calificación y la acción (reglas `.pc-*`
 * en index.css). Las cards pequeñas (205×240) no tienen variante Hover en Figma: en 155 px útiles no caben la
 * descripción, así que el panel solo suma la calificación (en la fila del precio) y el botón
 * «Agregar al carrito»; así crece 40 px y deja ver el producto. El margen baja de 24 a 12 px para ganar ancho.
 */
export function ProductCard({ product: p, height, tabletHeight = height, small, className = '' }: Props) {
  const { add, favorites, toggleFav } = useCart()
  const fav = favorites.has(p.id)
  // Antes de 1280 px las cards pequeñas bajan a 164 px y el texto largo no cabe: se acorta en todas para que sea el mismo.
  const wide = useMedia(WIDE)
  // Clic en la card: entra a la ficha del producto.
  const open = (x: typeof p) => goToProduct(x.id)

  /** Acción única del Info Glass; a la ficha se entra con clic en la card. */
  const action = (size: 'sm' | 'xs') => (
    <Button
      size={size}
      className="w-full min-w-0 whitespace-nowrap px-3"
      aria-label={`Agregar al carrito: ${p.name}`}
      onClick={(e) => {
        e.stopPropagation()
        add(p)
      }}
    >
      {wide ? 'Agregar al carrito' : 'Agregar'}
    </Button>
  )

  return (
    <article
      onClick={() => open(p)}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          open(p)
        }
      }}
      tabIndex={0}
      aria-label={p.name}
      style={{ '--pc-h': `${height}px`, '--pc-t': `${tabletHeight}px`, '--pc-m': `${small ? height : Math.min(400, Math.max(280, height))}px` } as CSSProperties}
      className={`pcard ${small ? 'pcard-sm' : 'pcard-lg'} group/card relative h-(--pc-m) min-w-0 cursor-pointer tablet:h-(--pc-t) wide:h-(--pc-h) outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent ${className}`}
    >
      <Card
        variant="photo"
        contrast="on-card"
        src={p.image}
        veil={false}
        className="!absolute inset-0 !h-full !w-full"
        action={
          <ButtonCorner
            variant="favorite"
            contrast="on-card"
            pressed={fav}
            aria-label={fav ? `Quitar ${p.name} de favoritos` : `Guardar ${p.name} en favoritos`}
            onClick={(e) => {
              e.stopPropagation()
              toggleFav(p.id)
            }}
          />
        }
      >
      {small ? (
        <div className="pc-panel glass-sm absolute flex flex-col rounded-2xl px-3 py-2">
          <p className="line-clamp-2 text-[13px] font-medium leading-[18px] text-ink">{shortName[p.id] ?? p.name}</p>
          <div className="flex h-4 items-center justify-between gap-2">
            <p className="text-[12px] font-semibold leading-4 text-ink">{formatCOP(p.price)}</p>
            <span className="pc-rating flex h-4 items-center"><NumberRating value={p.rating} /></span>
          </div>
          <div className="pc-more">
            <div>
              <div className="pt-2">{action('xs')}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="pc-panel glass absolute inset-x-0 bottom-0 flex flex-col rounded-2xl px-4 py-[11px]">
          <div className="flex h-5 items-center justify-between gap-3">
            <p className="min-w-0 truncate text-[14px] font-medium leading-5 text-white">{shortName[p.id] ?? p.name}</p>
            <p className="shrink-0 text-[14px] font-semibold leading-5 text-white">{formatCOP(p.price)}</p>
          </div>
          <div className="pc-more">
            <div>
              <div className="mt-2 flex h-[18px] items-center justify-between gap-3">
                <span className="min-w-0 truncate text-[12px] leading-4 text-meta">{p.meta}</span>
                <NumberRating value={p.rating} />
              </div>
              <div className="mt-2">{action('sm')}</div>
            </div>
          </div>
        </div>
      )}
      </Card>
    </article>
  )
}
