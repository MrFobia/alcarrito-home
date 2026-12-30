import { Avatar, Badge, Button, Icon } from 'antonia-bookcase'
import { formatCOP, lineKey } from '../data/catalog'
import { compartirCarrito } from '../compartir'
import { useCart } from '../cart'
import { DockPill } from './DockPill'
import { TABLET, useMedia } from '../useMedia'

const MAX = 4 // miniaturas visibles; el resto va en «+N»
const MAX_MOVIL = 2

/**
 * Dock flotante de Figma (Sticky Dock Container, 3460:12005): píldora de cristal abajo y centrada con una miniatura por
 * producto distinto (superpuestas, con su botón para quitarlo y la cantidad si es más de una), el resumen del carrito, «Ir al carrito» y «Compartir».
 * Al agregar algo, la confirmación aparece en la misma píldora y después vuelve el carrito (ver DockPill).
 */
export function Dock() {
  const { count } = useCart()
  return <DockPill visible={count > 0}>{count > 0 && <CarritoEnDock />}</DockPill>
}

/**
 * Contenido del carrito en el dock; la ficha también lo usa después de agregar. En móvil queda solo «Ir al carrito»:
 * quitar productos y compartir se hacen dentro del carrito.
 */
export function CarritoEnDock() {
  const { lines, count, total, setOpen, setQty, notify } = useCart()
  const tablet = useMedia(TABLET)
  // En móvil el ancho da para dos (miniaturas de 32): dos productos, o uno y «+N».
  const shown = lines.slice(0, tablet ? MAX : lines.length > MAX_MOVIL ? 1 : MAX_MOVIL)
  const extra = lines.length - shown.length

  const share = () => compartirCarrito(count, notify)

  return (
    <>
      <ul className="flex shrink-0 items-center -space-x-2 tablet:-space-x-3.5" aria-label="Productos en el carrito">
        {shown.map(({ product: p, qty }, i) => (
          <li key={lineKey(p)} className="relative grid h-12 w-8 shrink-0 place-items-center tablet:w-12" style={{ zIndex: MAX + 1 - i }}>
            <Avatar variant="photo" size={tablet ? 'md' : 'sm'} src={p.image} alt={p.name} ringed />
            {tablet && <button
              onClick={() => setQty(lineKey(p), 0)}
              aria-label={`Quitar ${p.name}`}
              className="dock-quitar absolute left-[30px] top-0 grid size-[18px] cursor-pointer place-items-center rounded-full border border-card bg-spec text-ink-btn"
            >
              <Icon name="close" size={12} />
            </button>}
            {qty > 1 && (
              <Badge type="number" label="unidades" className="absolute bottom-0 left-4 tablet:left-[28px]">
                {qty}
              </Badge>
            )}
          </li>
        ))}
        {extra > 0 && (
          <li
            aria-label={`${extra} productos más`}
            className="relative grid size-8 shrink-0 place-items-center self-center rounded-full border border-line bg-card tablet:size-12 text-[14px] font-semibold text-ink"
            style={{ zIndex: 0 }}
          >
            +{extra}
          </li>
        )}
      </ul>
      <p className="min-w-0 flex-1 text-[14px] font-semibold leading-5 text-ink tablet:min-w-[153px] tablet:flex-none" aria-live="polite">
        <span className="whitespace-nowrap">{count} {count === 1 ? 'artículo' : 'artículos'}</span><span className="hidden tablet:inline"> · </span>{' '}
        <span className="block whitespace-nowrap tablet:inline">{formatCOP(total)}</span>
      </p>
      <Button size="sm" onClick={() => setOpen(true)}>Ir al carrito</Button>
      {tablet && <Button size="sm" variant="secondary" onClick={share}>Compartir</Button>}
    </>
  )
}
