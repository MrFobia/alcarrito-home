import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Icon } from 'antonia-bookcase'
import { formatCOP, universes, type Product } from '../data/catalog'
import { productHref } from '../router'

const ANCHO = 297
const ALTO = 100
const MARGEN = 8

type Props = {
  product: Product
  /** Centro del punto, en % de la foto que lo contiene. */
  x: number
  y: number
  /** Turno del pulso de entrada. */
  orden: number
  abierto: boolean
  /** `centrar`: al tocar o con teclado, la foto deslizable lleva el punto al centro. */
  onAbrir: (centrar: boolean) => void
  onCerrar: () => void
}

/**
 * Punto sobre una foto que se abre en la tarjeta del producto (CAOS, Default → Hover). Es un solo enlace a la ficha: con
 * mouse o teclado se abre al llegar; al tocar, el primer toque lo abre y el segundo entra. Las transiciones están en index.css.
 */
export function PuntoProducto({ product: p, x, y, orden, abierto, onAbrir, onCerrar }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const tocadoCerrado = useRef(false)
  const medir = useRef((_aLaVista: boolean) => {})
  const [caja, setCaja] = useState({ w: ANCHO, dx: ANCHO / 2, dy: ALTO / 2 })

  // La tarjeta se centra en el punto y se corre lo justo para no salirse de la foto. Con mouse la foto
  // no se desliza, así que el límite es la parte que está a la vista.
  useLayoutEffect(() => {
    const foto = ref.current!.offsetParent as HTMLElement
    medir.current = (aLaVista) => {
      const marco = foto.parentElement!
      const desde = aLaVista ? marco.scrollLeft : 0
      const hasta = aLaVista ? desde + marco.clientWidth : foto.clientWidth
      const w = Math.min(ANCHO, marco.clientWidth - 2 * MARGEN)
      const correr = (centro: number, largo: number, min: number, max: number) =>
        centro - Math.min(Math.max(centro - largo / 2, min + MARGEN), max - largo - MARGEN)
      setCaja({
        w,
        dx: correr((x / 100) * foto.clientWidth, w, desde, hasta),
        dy: correr((y / 100) * foto.clientHeight, ALTO, 0, foto.clientHeight),
      })
    }
    const ro = new ResizeObserver(() => medir.current(false))
    ro.observe(foto)
    ro.observe(foto.parentElement!)
    return () => ro.disconnect()
  }, [x, y])

  return (
    <a
      ref={ref}
      href={productHref(p.id)}
      data-escena
      data-abierto={abierto || undefined}
      className="punto"
      style={{ left: `${x}%`, top: `${y}%`, '--w': `${caja.w}px`, '--h': `${ALTO}px`, '--dx': `${-caja.dx}px`, '--dy': `${-caja.dy}px`, '--orden': orden } as CSSProperties}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        medir.current(true)
        onAbrir(false)
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onCerrar()}
      onPointerDown={(e) => { tocadoCerrado.current = e.pointerType !== 'mouse' && !abierto }}
      onFocus={(e) => {
        if (!e.currentTarget.matches(':focus-visible')) return
        medir.current(false)
        onAbrir(true)
      }}
      onBlur={onCerrar}
      onClick={(e) => {
        if (!tocadoCerrado.current) return
        tocadoCerrado.current = false
        e.preventDefault()
        medir.current(false)
        onAbrir(true)
      }}
    >
      <span className="punto-centro" aria-hidden="true" />
      <span className="punto-tarjeta">
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="punto-linea flex flex-col">
            <span className="text-[16px] font-semibold leading-5 text-ink">{p.name}</span>{' '}
            <span className="text-[14px] font-light leading-[18px] text-body">{universes.find((u) => u.category === p.category)?.name}</span>
          </span>{' '}
          <span className="punto-linea text-[20px] font-light leading-6 text-ink">{formatCOP(p.price)}</span>
        </span>
        <span className="h-[84px] w-px shrink-0 bg-[var(--color-ds-border-general-default-on-card)]" aria-hidden="true" />
        <span className="punto-flecha grid size-7 shrink-0 place-items-center text-ink" aria-hidden="true">
          <Icon name="chevron-right" size={20} />
        </span>
      </span>
    </a>
  )
}
