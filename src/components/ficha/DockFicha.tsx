import { useEffect, useState } from 'react'
import { Button, Icon } from 'antonia-bookcase'
import { formatCOP, type Product } from '../../data/catalog'
import { shortName } from '../../data/ficha/productos'
import { compra } from '../../data/ficha/compra'
import { useCart } from '../../cart'
import { DockPill } from '../DockPill'
import { compartir } from '../../compartir'
import type { Seleccion } from './useSeleccion'
import { DESKTOP, TABLET, useMedia } from '../../useMedia'

/**
 * Dock flotante acompañante (Figma 3328:1514): píldora de cristal abajo y centrada con el producto, su precio, «Comprar
 * ahora» y «Agregar al carrito» (en tablet y escritorio, además «Compartir»). Aparece cuando los botones de la columna
 * (`#ficha-botones`) no se ven, por arriba o por abajo, para que la compra esté siempre a mano y nunca dos veces.
 */
export function DockFicha({ product: p, seleccion: sel }: { product: Product; seleccion: Seleccion }) {
  const { add, setOpen, notify } = useCart()
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = document.getElementById('ficha-botones')
    if (!target) return
    let io: IntersectionObserver
    const observar = () => {
      io?.disconnect()
      // Lo que tapa por arriba: el encabezado compacto y, en móvil y tablet, la foto fija.
      const fija = !desktop && innerHeight >= 600 // en pantallas bajas la foto no queda fija
      const foto = !fija ? 0 : Math.round(tablet ? innerHeight * 0.38 : Math.min(Math.max(innerHeight * 0.28, 200), 360))
      const tapa = (desktop ? 96 : tablet ? 80 : 124) + foto
      io = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio < 0.99), { rootMargin: `-${tapa}px 0px 0px 0px`, threshold: [0, 0.99, 1] })
      io.observe(target)
    }
    observar()
    addEventListener('resize', observar)
    return () => {
      removeEventListener('resize', observar)
      io.disconnect()
    }
  }, [desktop, tablet])

  // Con el dock a la vista, los botones de la columna que asoman a medias se ocultan: nunca hay dos pares.
  useEffect(() => {
    document.getElementById('ficha-botones')?.classList.toggle('invisible', visible)
  }, [visible])

  const agregar = () => {
    if (!sel.validar()) return false
    add(sel.producto, sel.qty)
    return true
  }
  const share = () => compartir({ title: p.name, text: `${p.name} en AlCarrito` }, notify)
  // En móvil los botones van más ajustados para que el precio quepa entero.
  const boton = tablet ? '!min-h-11 !min-w-0' : '!min-h-11 !min-w-0 !px-3'
  const detalle = [sel.qty > 1 && `${sel.qty} unidades`, tablet && sel.variant].filter(Boolean).join(' · ')

  return (
    // La píldora no conoce el área segura: se le suma aquí.
    <div className="[&>div]:pb-[env(safe-area-inset-bottom)]">
      <DockPill visible={visible}>
        {tablet && <img src={compra[p.id]?.avatar ?? p.image} alt="" className="size-[44px] shrink-0 rounded-full object-cover" />}
        {/* El precio va en su propia línea: con nombres largos se cortaba. */}
        <p className="min-w-0 flex-1 text-[13px] font-medium leading-5 text-white tablet:text-[14px] tablet:w-[220px] tablet:flex-none">
          {tablet && <span className="block truncate">{shortName[p.id] ?? p.name}</span>}
          <span className="block truncate font-semibold">{formatCOP(sel.price * sel.qty)}{detalle && <span className="text-[12px] font-normal text-sub"> · {detalle}</span>}</span>
          {!tablet && sel.falta && <span className="block truncate text-[12px] font-normal text-sub">Falta la talla</span>}
        </p>
        <div className="flex shrink-0 gap-2">
          <Button size="sm" className={boton} onClick={() => agregar() && setOpen(true)}>Comprar ahora</Button>
          <Button size="sm" variant="secondary" className={boton} onClick={agregar} aria-label={`Agregar al carrito: ${p.name}`}>{tablet ? 'Agregar al carrito' : 'Agregar'}</Button>
          {tablet && <Button size="sm" variant="secondary" iconOnly aria-label="Compartir" onClick={share}><Icon name="share" /></Button>}
        </div>
      </DockPill>
    </div>
  )
}
