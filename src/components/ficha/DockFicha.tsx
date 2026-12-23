import { useEffect, useState } from 'react'
import { Button, Icon } from 'antonia-bookcase'
import { formatCOP, type Product } from '../../data/catalog'
import { shortName } from '../../data/ficha/productos'
import { compra } from '../../data/ficha/compra'
import { useCart } from '../../cart'
import { CarritoEnDock } from '../Dock'
import { DockPill } from '../DockPill'
import { compartir } from '../../compartir'
import type { Seleccion } from './useSeleccion'
import { TABLET, useMedia } from '../../useMedia'

/**
 * Dock flotante acompañante (Figma 3328:1514): píldora de cristal abajo y centrada con el avatar del producto,
 * nombre, precio y variante elegida, «Agregar al carrito» y «Compartir». Aparece cuando el botón «Agregar al carrito» de la sección 01
 * (`#ficha-agregar`) sale de la vista hacia arriba y se oculta al volver. Con movimiento reducido no anima.
 * Al agregar algo desde la ficha muestra la confirmación y luego se queda con el carrito, también arriba.
 */
export function DockFicha({ product: p, seleccion: sel }: { product: Product; seleccion: Seleccion }) {
  const { add, notify, bump, count } = useCart()
  const tablet = useMedia(TABLET)
  const [bumpInicial] = useState(bump)
  const conCarrito = bump !== bumpInicial && count > 0
  const [visible, setVisible] = useState(false)
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    const target = document.getElementById('ficha-agregar')
    if (!target) return
    // El área se extiende hacia abajo: así solo cuenta como «fuera» cuando queda arriba. En móvil el botón empieza bajo el
    // borde inferior y, sin esto, un scroll rápido lo saltaría sin avisar.
    const io = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), { rootMargin: '0px 0px 100000px 0px' })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  const share = () => compartir({ title: p.name, text: `${p.name} en AlCarrito` }, notify)

  return (
    <DockPill visible={conCarrito || (visible && !closed)} contentKey={conCarrito ? 'carrito' : 'producto'}>
      {conCarrito ? <CarritoEnDock /> : (
      <>
        <div className="relative size-[46px] shrink-0">
          <img src={compra[p.id]?.avatar ?? p.image} alt="" className="absolute left-0 top-[2px] size-[44px] rounded-full object-cover" />
          <button
            onClick={() => setClosed(true)}
            aria-label="Cerrar el dock del producto"
            className="absolute left-[28px] top-0 grid size-[18px] cursor-pointer after:absolute after:-inset-2 place-items-center rounded-full border-[1.5px] border-[#14171f] bg-spec text-ink-btn"
          >
            <Icon name="close" size={12} />
          </button>
        </div>
        {/* El precio va en su propia línea: con nombres largos se cortaba. */}
        <p className="min-w-0 flex-1 text-[14px] font-medium leading-5 text-white tablet:w-[220px] tablet:flex-none">
          <span className="block truncate">{shortName[p.id] ?? p.name}</span>
          <span className="block truncate"><span className="font-semibold">{formatCOP(sel.price * sel.qty)}</span>{(sel.qty > 1 || (tablet && sel.variant)) && <span className="text-[12px] font-normal text-sub"> · {[sel.qty > 1 && `${sel.qty} unidades`, tablet && sel.variant].filter(Boolean).join(' · ')}</span>}</span>
        </p>
        <Button size="sm" onClick={() => sel.validar() && add(sel.producto, sel.qty)} aria-label={sel.falta ? undefined : `Agregar al carrito: ${p.name}`}>{sel.falta ? 'Elegir talla' : tablet ? 'Agregar al carrito' : 'Agregar'}</Button>
        {tablet ? (
          <Button size="sm" variant="secondary" onClick={share}>Compartir</Button>
        ) : (
          <Button size="sm" variant="secondary" iconOnly aria-label="Compartir" onClick={share}><Icon name="share" /></Button>
        )}
      </>
      )}
    </DockPill>
  )
}
