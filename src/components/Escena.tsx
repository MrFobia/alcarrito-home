import { useEffect, useRef, useState } from 'react'
import { Button, Chip, ChipGroup } from 'antonia-bookcase'
import { products, type Product } from '../data/catalog'
import { useReveal } from './useReveal'
import { PuntoProducto } from './PuntoProducto'
import escena from '../assets/escena/escena-escritorio.jpg'

/** Centro de cada producto en la foto, en % de su recorte de 1328×486. */
const piezas: { product: Product; x: number; y: number }[] = [
  { product: products.parlanteAtelier, x: 18.8, y: 79.8 },
  { product: products.lampara, x: 31.7, y: 70.8 },
  { product: products.dialTermo, x: 73.4, y: 80.8 },
]

/**
 * Escena comprable: un punto sobre cada producto que se abre en su tarjeta. Desde escritorio la foto cabe entera; en móvil y
 * tablet conserva su alto, se desliza en horizontal y los chips llevan a cada punto.
 */
export function Escena() {
  const ref = useReveal<HTMLElement>()
  const [abierta, setAbierta] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  const abrir = (id: string) => setAbierta(id)
  const cerrar = (id: string) => setAbierta((a) => (a === id ? null : a))

  const centrar = (x: number, behavior: ScrollBehavior) => {
    const el = scroller.current!
    el.scrollTo({ left: (x / 100) * el.scrollWidth - el.clientWidth / 2, behavior })
  }
  // Al deslizar, la foto arranca en la lámpara. Si cabe entera, no hay nada que mover.
  useEffect(() => centrar(piezas[1].x, 'instant'), [])

  const elegir = (id: string) => {
    abrir(id)
    centrar(piezas.find((p) => p.product.id === id)!.x, matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')
  }

  // Tocar fuera o pulsar Escape cierra la tarjeta.
  useEffect(() => {
    if (!abierta) return
    const fuera = (e: PointerEvent) => {
      if (!(e.target as Element).closest('[data-escena]')) setAbierta(null)
    }
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierta(null)
    document.addEventListener('pointerdown', fuera)
    document.addEventListener('keydown', tecla)
    return () => {
      document.removeEventListener('pointerdown', fuera)
      document.removeEventListener('keydown', tecla)
    }
  }, [abierta])

  return (
    <section ref={ref} className="reveal mx-auto flex w-full max-w-[1440px] flex-col gap-5 overflow-x-clip px-canva py-8 tablet:gap-7 desktop:py-14">
      <div className="flex flex-col items-start gap-4 tablet:flex-row tablet:items-end tablet:justify-between">
        <h2 className="titulo-seccion text-balance">Un espacio curado. Cada objeto, a un clic.</h2>
        <Button variant="secondary" size="sm" href="#">Ver las 3 piezas</Button>
      </div>

      <div data-escena className="desktop:hidden">
        <ChipGroup aria-label="Piezas de la escena" selectionMode="single" value={abierta ? [abierta] : []} onValueChange={(v) => (v[0] ? elegir(v[0]) : setAbierta(null))} className="flex flex-wrap gap-2">
          {piezas.map(({ product: p }) => (
            <Chip key={p.id} value={p.id} icon={false}>{p.name}</Chip>
          ))}
        </ChipGroup>
      </div>

      <div ref={scroller} className="overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-[var(--ds-responsive-radius-container-on-canva)] [scrollbar-width:none]">
        <div className="relative aspect-[1328/486] h-[320px] overflow-hidden tablet:h-[440px] desktop:h-auto desktop:w-full">
          <img src={escena} alt="Escritorio con parlante, lámpara y termo" className="size-full max-w-none object-cover" />
          {/* Una luz por producto: al cambiar, una se funde con la otra en su sitio, sin saltar. */}
          {piezas.map(({ product, x, y }) => (
            <div
              key={product.id}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${abierta === product.id ? 'opacity-100' : 'opacity-0'}`}
              style={{ background: `radial-gradient(circle at ${x}% ${y}%, transparent 12%, color-mix(in srgb, var(--color-ds-primitives-color-primary-n01) 50%, transparent) 42%)` }}
            />
          ))}
          {piezas.map(({ product, x, y }, i) => (
            <PuntoProducto
              key={product.id}
              product={product}
              x={x}
              y={y}
              orden={i}
              abierto={abierta === product.id}
              onAbrir={(centrado) => (centrado ? elegir : abrir)(product.id)}
              onCerrar={() => cerrar(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
