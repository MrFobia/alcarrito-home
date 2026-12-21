import { Button, ButtonCorner, Card, NumberRating } from 'antonia-bookcase'
import { formatCOP, type Product } from '../data/catalog'
import { useCart } from '../cart'
import { goToProduct } from '../router'

/** `narrow`: card grande en columnas angostas (284 px en la ficha): «Agregar» y «Ver» compactos para que quepan. */
type Props = { product: Product; height: number; small?: boolean; narrow?: boolean; className?: string }

/**
 * Card de producto de Figma (3137:2606 expandida, 3137:2684 en reposo). En reposo el Info Glass muestra solo nombre y
 * precio; con hover o foco dentro se extiende con la especificación, la calificación y las acciones (reglas `.pc-*`
 * en index.css). Las cards pequeñas (205×240) no tienen variante Hover en Figma: en 155 px útiles no caben la
 * descripción ni los botones completos, así que el panel solo suma la calificación (en la fila del precio) y una fila
 * con «Agregar» y «Ver»; así crece 40 px y deja ver el producto. El margen baja de 24 a 12 px para ganar ancho.
 */
export function ProductCard({ product: p, height, small, narrow, className = '' }: Props) {
  const { add, favorites, toggleFav } = useCart()
  const fav = favorites.has(p.id)
  // Clic en la card o en «Ver»: entra a la ficha del producto.
  const open = (x: typeof p) => goToProduct(x.id)

  /** Acciones del Info Glass. Compactas (cards pequeñas): «Agregar» y «Ver» en una fila que cabe en 155 px. */
  const actions = (size: 'sm' | 'xs', compact: boolean) => (
    <div className="flex gap-2">
      <Button
        size={size}
        className={compact ? 'min-w-0 flex-1 px-3' : 'flex-1'}
        aria-label={compact ? `Agregar ${p.name} al carrito` : undefined}
        onClick={(e) => {
          e.stopPropagation()
          add(p)
        }}
      >
        {compact ? 'Agregar' : 'Agregar al carrito'}
      </Button>
      <Button
        size={size}
        variant="secondary"
        className={compact ? 'min-w-0 px-3' : undefined}
        aria-label={compact ? `Ver ${p.name}` : undefined}
        onClick={(e) => {
          e.stopPropagation()
          open(p)
        }}
      >
        Ver
      </Button>
    </div>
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
      style={{ height }}
      className={`pcard ${small ? 'pcard-sm' : 'pcard-lg'} group/card relative cursor-pointer outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent ${className}`}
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
          <p className="truncate text-[13px] font-medium leading-[18px] text-ink">{p.name}</p>
          <div className="flex h-4 items-center justify-between gap-2">
            <p className="text-[12px] font-semibold leading-4 text-ink">{formatCOP(p.price)}</p>
            <span className="pc-rating flex h-4 items-center"><NumberRating value={p.rating} /></span>
          </div>
          <div className="pc-more">
            <div>
              <div className="pt-2">{actions('xs', true)}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="pc-panel glass absolute inset-x-0 bottom-0 flex flex-col rounded-2xl px-4 py-[11px]">
          <div className="flex h-5 items-center justify-between gap-3">
            <p className="min-w-0 truncate text-[14px] font-medium leading-5 text-white">{p.name}</p>
            <p className="shrink-0 text-[14px] font-semibold leading-5 text-white">{formatCOP(p.price)}</p>
          </div>
          <div className="pc-more">
            <div>
              <div className="mt-2 flex h-[18px] items-center justify-between gap-3">
                <span className="min-w-0 truncate text-[12px] leading-4 text-meta">{p.meta}</span>
                <NumberRating value={p.rating} />
              </div>
              <div className="mt-2">{actions('sm', !!narrow)}</div>
            </div>
          </div>
        </div>
      )}
      </Card>
    </article>
  )
}
