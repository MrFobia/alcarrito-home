import { EmptyState, Modal, NumberPicker } from 'antonia-bookcase'
import { formatCOP, lineKey } from '../data/catalog'
import { useCart } from '../cart'
import { compartirCarrito } from '../compartir'
import { TABLET, useMedia } from '../useMedia'

export function CartDrawer() {
  const { open, setOpen, lines, setQty, total, count, notify } = useCart()
  // En móvil el dock no tiene espacio para «Compartir», así que la acción pasa aquí.
  const tablet = useMedia(TABLET)
  return (
    <Modal
      lateral
      open={open}
      onOpenChange={setOpen}
      title={`Tu carrito (${count})`}
      closeLabel="Cerrar carrito"
      primaryAction={{ label: 'Ir a pagar', disabled: !lines.length }}
      secondaryAction={!tablet && lines.length ? { label: 'Compartir', onClick: () => compartirCarrito(count, notify) } : undefined}
    >
      {lines.length === 0 && <EmptyState title="Tu carrito está vacío" description="Aún no tienes productos. Explora el feed y agrega lo que te guste." />}
      {lines.map(({ product: p, qty }) => (
        <div key={lineKey(p)} className="flex gap-4">
          <img src={p.image} alt="" className="size-20 rounded-xl object-cover" />
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            <div>
              <p className="text-[14px] font-light">{p.name}</p>
              {p.variant && <p className="text-[12px] font-light leading-5 text-sub">{p.variant}</p>}
            </div>
            <div className="flex items-center justify-between gap-2">
              <NumberPicker size="md" aria-label={`Cantidad de ${p.name}`} min={0} value={qty} onValueChange={(v) => setQty(lineKey(p), v ?? 0)} decrementLabel="Menos" incrementLabel="Más" className="w-[132px]" />
              <p className="text-[14px] font-semibold">{formatCOP(p.price * qty)}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="flex flex-col gap-3 border-t border-line pt-4">
        <div className="flex justify-between text-[14px] font-light text-body"><span>Envío 24 h Inter Rapidísimo</span><span>Gratis</span></div>
        <div className="flex justify-between text-[20px] font-semibold"><span>Total</span><span>{formatCOP(total)}</span></div>
      </div>
    </Modal>
  )
}
