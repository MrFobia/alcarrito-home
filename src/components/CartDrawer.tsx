import { ButtonLink, Modal, NumberPicker, Toast as CaosToast } from 'antonia-bookcase'
import { formatCOP } from '../data/catalog'
import { useCart } from '../cart'

export function Toast() {
  const { toast, setOpen } = useCart()
  if (!toast) return null
  return (
    <div className="animate-fade-up fixed bottom-28 right-8 z-50">
      <CaosToast type="success" title={toast} description={<ButtonLink iconRight={false} onClick={() => setOpen(true)}>Ver carrito</ButtonLink>} />
    </div>
  )
}

export function CartDrawer() {
  const { open, setOpen, lines, setQty, total, count } = useCart()
  return (
    <Modal
      lateral
      open={open}
      onOpenChange={setOpen}
      title={`Tu carrito (${count})`}
      closeLabel="Cerrar carrito"
      primaryAction={{ label: 'Ir a pagar', disabled: !lines.length }}
    >
      {lines.length === 0 && <p className="text-[14px] font-light text-sub">Aún no tienes productos. Explora el feed y agrega lo que te guste.</p>}
      {lines.map(({ product: p, qty }) => (
        <div key={p.id} className="flex gap-4">
          <img src={p.image} alt="" className="size-20 rounded-xl object-cover" />
          <div className="flex flex-1 flex-col justify-between gap-2">
            <p className="text-[14px]">{p.name}</p>
            <div className="flex items-center justify-between gap-2">
              <NumberPicker size="md" aria-label={`Cantidad de ${p.name}`} min={0} value={qty} onValueChange={(v) => setQty(p.id, v ?? 0)} decrementLabel="Menos" incrementLabel="Más" className="w-[132px]" />
              <p className="text-[14px] font-semibold">{formatCOP(p.price * qty)}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="flex flex-col gap-3 border-t border-line pt-4">
        <div className="flex justify-between text-[14px] font-light text-body"><span>Envío 24 h Inter Rapidísimo</span><span>Gratis</span></div>
        <div className="flex justify-between text-[20px] font-medium"><span>Total</span><span>{formatCOP(total)}</span></div>
      </div>
    </Modal>
  )
}
