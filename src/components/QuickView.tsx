import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { Icon, Modal, NumberPicker, NumberRating, Tag } from 'antonia-bookcase'
import { formatCOP, type Product } from '../data/catalog'
import { useCart } from '../cart'

const Ctx = createContext<(p: Product) => void>(() => {})

// eslint-disable-next-line react-refresh/only-export-components
export const useQuickView = () => useContext(Ctx)

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const { add } = useCart()
  const open = useCallback((x: Product) => {
    setQty(1)
    setP(x)
  }, [])

  return (
    <Ctx.Provider value={open}>
      {children}
      <Modal
        open={!!p}
        onOpenChange={(o) => !o && setP(null)}
        title={p?.name}
        closeLabel="Cerrar"
        primaryAction={
          p
            ? {
                label: `Agregar al carrito · ${formatCOP(p.price * qty)}`,
                onClick: () => {
                  add(p, qty)
                  setP(null)
                },
              }
            : undefined
        }
      >
        {p && (
          <div className="grid gap-5 tablet:grid-cols-2 tablet:gap-8">
            <img src={p.image} alt={p.name} className="aspect-[4/3] w-full tablet:aspect-[4/5] rounded-[24px] object-cover" />
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <Tag size="sm">{p.category}</Tag>
                <NumberRating value={p.rating} />
              </div>
              <p className="text-[14px] font-light leading-5 text-sub">{p.meta}. Vendido por una tienda con estándar verificado de AlCarrito.</p>
              <div className="flex items-baseline gap-3">
                <span className="text-[24px] font-semibold">{formatCOP(p.price)}</span>
                {p.oldPrice && <span className="text-[16px] font-light text-sub line-through">{formatCOP(p.oldPrice)}</span>}
              </div>
              <NumberPicker size="md" aria-label="Cantidad" min={1} value={qty} onValueChange={(v) => setQty(v ?? 1)} decrementLabel="Menos" incrementLabel="Más" className="w-[168px]" />
              <div className="mt-auto flex flex-col gap-2 border-t border-line pt-5 text-[12px] font-light text-body">
                <span className="flex items-center gap-2"><Icon name="truck" size={16} /> Envío 24 h con Inter Rapidísimo</span>
                <span className="flex items-center gap-2"><Icon name="shield-tick" size={16} /> Tienda oficial verificada</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Ctx.Provider>
  )
}
