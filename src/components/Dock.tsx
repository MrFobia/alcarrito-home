import { Button, Icon } from 'antonia-bookcase'
import { formatCOP } from '../data/catalog'
import { useCart } from '../cart'

const MAX = 4 // miniaturas visibles; el resto va en «+N»

/**
 * Dock flotante de Figma (Sticky Dock Container, 3460:12005): píldora de cristal abajo y centrada con una miniatura por
 * producto distinto (superpuestas, con su botón para quitarlo y la cantidad si es más de una), el resumen del carrito, «Ir al carrito» y «Compartir».
 */
export function Dock() {
  const { lines, count, total, setOpen, setQty, notify } = useCart()
  if (count === 0) return null
  const shown = lines.slice(0, MAX)
  const extra = lines.length - shown.length

  const share = async () => {
    const data = { title: 'AlCarrito', text: `${count} ${count === 1 ? 'artículo' : 'artículos'} en mi carrito de AlCarrito`, url: window.location.href }
    try {
      if (navigator.share) await navigator.share(data)
      else {
        await navigator.clipboard.writeText(data.url)
        notify('Enlace copiado')
      }
    } catch {
      /* el usuario canceló */
    }
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center">
      <div className="glass-dock pointer-events-auto flex items-center gap-5 rounded-full py-3 pl-[18px] pr-4">
        <ul className="flex shrink-0 items-center -space-x-3.5" aria-label="Productos en el carrito">
          {shown.map(({ product: p, qty }, i) => (
            <li key={p.id} className="relative size-[46px] shrink-0" style={{ zIndex: MAX + 1 - i }}>
              <img src={p.image} alt={p.name} className="absolute left-0 top-[2px] size-[44px] rounded-full border-[1.5px] border-[#14171f] object-cover" />
              <button
                onClick={() => setQty(p.id, 0)}
                aria-label={`Quitar ${p.name}`}
                className="absolute left-[28px] top-0 grid size-[18px] cursor-pointer place-items-center rounded-full border-[1.5px] border-[#14171f] bg-spec text-ink-btn"
              >
                <Icon name="close" size={12} />
              </button>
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
        <p className="min-w-[153px] text-[15px] font-medium leading-5 text-white" aria-live="polite">
          {count} {count === 1 ? 'artículo' : 'artículos'} · {formatCOP(total)}
        </p>
        <Button size="sm" onClick={() => setOpen(true)}>Ir al carrito</Button>
        <Button size="sm" variant="secondary" onClick={share}>Compartir</Button>
      </div>
    </div>
  );
}
