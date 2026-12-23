import { Button, Icon } from 'antonia-bookcase'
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
  // En móvil el ancho da para dos: dos productos, o uno y «+N».
  const shown = lines.slice(0, tablet ? MAX : lines.length > MAX_MOVIL ? 1 : MAX_MOVIL)
  const extra = lines.length - shown.length

  const share = () => compartirCarrito(count, notify)

  return (
    <>
      <ul className="flex shrink-0 items-center -space-x-3.5" aria-label="Productos en el carrito">
        {shown.map(({ product: p, qty }, i) => (
          <li key={lineKey(p)} className="relative size-[46px] shrink-0" style={{ zIndex: MAX + 1 - i }}>
            <img src={p.image} alt={p.name} className="absolute left-0 top-[2px] size-[44px] rounded-full border-[1.5px] border-[#14171f] object-cover" />
            {tablet && <button
              onClick={() => setQty(lineKey(p), 0)}
              aria-label={`Quitar ${p.name}`}
              className="absolute left-[28px] top-0 grid size-[18px] cursor-pointer place-items-center rounded-full border-[1.5px] border-[#14171f] bg-spec text-ink-btn"
            >
              <Icon name="close" size={12} />
            </button>}
            {qty > 1 && (
              <span
                aria-label={`${qty} unidades`}
                className="absolute bottom-0 left-[26px] grid h-[18px] min-w-[18px] place-items-center rounded-full border-[1.5px] border-[#14171f] bg-white px-1 text-[10px] font-semibold leading-none text-ink-btn"
              >
                {qty}
              </span>
            )}
          </li>
        ))}
        {extra > 0 && (
          <li
            aria-label={`${extra} productos más`}
            className="relative grid size-[44px] shrink-0 place-items-center self-end rounded-full border border-[#ffffff3d] bg-[#14171c] text-[13px] font-medium text-white"
            style={{ zIndex: 0 }}
          >
            +{extra}
          </li>
        )}
      </ul>
      <p className="min-w-0 flex-1 text-[14px] font-medium leading-5 text-white tablet:min-w-[153px] tablet:flex-none tablet:text-[15px]" aria-live="polite">
        <span className="whitespace-nowrap">{count} {count === 1 ? 'artículo' : 'artículos'}</span><span className="hidden tablet:inline"> · </span>{' '}
        <span className="block whitespace-nowrap font-semibold tablet:inline tablet:font-medium">{formatCOP(total)}</span>
      </p>
      <Button size="sm" onClick={() => setOpen(true)}>Ir al carrito</Button>
      {tablet && <Button size="sm" variant="secondary" onClick={share}>Compartir</Button>}
    </>
  )
}
