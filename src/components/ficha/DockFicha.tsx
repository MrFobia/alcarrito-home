import { useEffect, useState } from 'react'
import { Button, Icon } from 'antonia-bookcase'
import { formatCOP, type Product } from '../../data/catalog'
import { shortName } from '../../data/ficha/productos'
import { compra } from '../../data/ficha/compra'
import { useCart } from '../../cart'

/**
 * Dock flotante acompañante (Figma 3328:1514): píldora de cristal abajo y centrada con el avatar del producto,
 * «nombre · precio», «Agregar al carrito» y «Compartir». Aparece cuando el botón «Agregar al carrito» de la sección 01
 * (`#ficha-agregar`) sale de la vista hacia arriba y se oculta al volver. Con movimiento reducido no anima.
 */
export function DockFicha({ product: p }: { product: Product }) {
  const { add, notify } = useCart()
  const [visible, setVisible] = useState(false)
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    const target = document.getElementById('ficha-agregar')
    if (!target) return
    const io = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(target)
    return () => io.disconnect()
  }, [])

  const share = async () => {
    const data = { title: p.name, text: `${p.name} en AlCarrito`, url: window.location.href }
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

  const show = visible && !closed
  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 motion-reduce:translate-y-0'
      }`}
    >
      <div className="glass-dock pointer-events-auto flex items-center gap-5 rounded-full py-3 pl-[18px] pr-4">
        <div className="relative size-[46px] shrink-0">
          <img src={compra[p.id]?.avatar ?? p.image} alt="" className="absolute left-0 top-[2px] size-[44px] rounded-full object-cover" />
          <button
            onClick={() => setClosed(true)}
            aria-label="Cerrar el dock del producto"
            className="absolute left-[28px] top-0 grid size-[18px] cursor-pointer place-items-center rounded-full border-[1.5px] border-[#14171f] bg-spec text-ink-btn"
          >
            <Icon name="close" size={12} />
          </button>
        </div>
        <p className="w-[192px] truncate text-[15px] font-medium leading-5 text-white">
          {shortName[p.id] ?? p.name} · {formatCOP(p.price)}
        </p>
        <Button size="sm" onClick={() => add(p)}>Agregar al carrito</Button>
        <Button size="sm" variant="secondary" onClick={share}>Compartir</Button>
      </div>
    </div>
  )
}
