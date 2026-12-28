import type { MouseEvent } from 'react'
import { Button } from 'antonia-bookcase'
import { allProducts, type Product } from '../data/catalog'
import { temporada } from '../data/home'
import { productHref } from '../router'
import { irA } from '../scroll'
import { DESKTOP, TABLET, useMedia } from '../useMedia'
import { useReveal } from './useReveal'

/** Fotos de la persona usando el producto; si un producto de la temporada no tiene, se usa la de catálogo. */
const enUso = import.meta.glob<string>('../assets/ficha/relleno/*/*-uso.jpg', { eager: true, import: 'default' })
const foto = (p: Product) => Object.entries(enUso).find(([ruta]) => ruta.endsWith(`/${p.id}-uso.jpg`))?.[1] ?? p.image

/** Dónde está el producto en las fotos apaisadas, para que el recorte vertical no lo corte. */
const ENFOQUE: Record<string, string> = { reloj: '45% 60%', difusor: '22% 50%', termo: '56% 50%' }

/** La tarjeta entera enlaza a la ficha; el nombre va debajo, sobre fondo sólido, y es el nombre del enlace. */
function Regalo({ p, className }: { p: Product; className: string }) {
  return (
    <a href={productHref(p.id)} className="group flex min-h-11 min-w-0 flex-col gap-2 rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#1f1a14]">
      <span className={`block overflow-clip rounded-2xl ${className}`}>
        <img
          src={foto(p)}
          alt=""
          loading="lazy"
          style={{ objectPosition: ENFOQUE[p.id] }}
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="text-[14px] font-medium leading-5 underline-offset-4 group-hover:underline group-focus-visible:underline">{p.name}</span>
    </a>
  )
}

/** Banner de temporada: todo el texto y los productos salen de `temporada` (data/home.ts). */
export function BannerTemporada() {
  const ref = useReveal<HTMLElement>()
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)
  const regalos = temporada.productos.map((id) => allProducts[id]).filter(Boolean)
  const { href, texto } = temporada.accion

  // Un ancla de sección se recorre con irA: así funciona también si el hash ya es ese. El foco va con la vista.
  const ir = (e: MouseEvent) => {
    if (!/^#[\w-]+$/.test(href)) return
    e.preventDefault()
    const id = href.slice(1)
    document.getElementById(id)?.focus({ preventScroll: true })
    irA(id)
  }

  const accion = (
    <Button size="md" href={href} onClick={ir} fullWidth={!tablet} className="!bg-[#1f1a14] !text-[#f6efe3] hover:!bg-[#3a3128] focus-visible:!outline-2 focus-visible:!outline-offset-2 focus-visible:!outline-[#1f1a14]">
      {texto}
    </Button>
  )

  return (
    <section ref={ref} aria-labelledby="temporada-titulo" className="reveal mx-auto max-w-[1440px] px-canva py-8 desktop:py-14">
      <div className="flex flex-col gap-6 rounded-[24px] bg-[#eee3d0] px-4 py-6 text-[#1f1a14] tablet:gap-8 tablet:p-8 desktop:grid desktop:grid-cols-[4fr_8fr] desktop:items-stretch wide:p-12">
        <div className="flex flex-col items-start gap-6 desktop:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-[14px] font-semibold leading-5 text-[#8a2f1d]">{temporada.etiqueta}</p>
            <h2 id="temporada-titulo" className="text-balance text-[32px] font-medium leading-[36px] tracking-[-0.5px] tablet:text-[40px] tablet:leading-[44px] wide:text-[52px] wide:leading-[56px]">
              {temporada.titulo}
            </h2>
            <p className="max-w-[36ch] text-[16px] leading-6 text-[#4a4238]">{temporada.texto}</p>
          </div>
          {tablet && accion}
        </div>
        {tablet ? (
          <div className="grid grid-cols-3 gap-4 wide:gap-5">
            {regalos.map((p) => (
              <Regalo key={p.id} p={p} className={desktop ? 'h-[360px] wide:h-[440px]' : 'h-[300px]'} />
            ))}
          </div>
        ) : (
          // Móvil: el primer regalo a todo el ancho y los demás en pareja.
          <div className="grid grid-cols-2 gap-3">
            {regalos.map((p, i) => (
              <div key={p.id} className={`grid min-w-0 ${i === 0 ? 'col-span-2' : ''}`}>
                <Regalo p={p} className={i === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'} />
              </div>
            ))}
          </div>
        )}
        {!tablet && accion}
      </div>
    </section>
  )
}
