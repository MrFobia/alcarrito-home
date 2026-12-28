import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { Icon, NumberRating } from 'antonia-bookcase'
import { allProducts, formatCOP, type Product } from '../data/catalog'
import { shortName, tiendas, type Tienda } from '../data/ficha/productos'
import { tiendasHome } from '../data/home'
import { productHref, searchHref } from '../router'
import { useMedia } from '../useMedia'

/** Fotos de la persona usando el producto; si no hay, la de catálogo. */
const enUso = import.meta.glob<string>('../assets/ficha/relleno/*/*-uso.jpg', { eager: true, import: 'default' })
const foto = (p: Product) => Object.entries(enUso).find(([ruta]) => ruta.endsWith(`/${p.id}-uso.jpg`))?.[1] ?? p.image

/** Dónde está el producto en las fotos apaisadas, para que el recorte vertical no lo corte. */
const ENFOQUE: Record<string, string> = {
  mirrorless: '42% 50%', kitCreador: '30% 50%', bolsoDV: '52% 50%', studio: '60% 50%', parlante: '32% 50%', camara: '42% 50%',
  lampara: '28% 50%', dialTermo: '66% 50%', difusor: '30% 50%', libreta: '62% 50%', tenis: '48% 50%', termo: '56% 50%',
}

/** Con espacio y movimiento permitido, la sección se fija y las tarjetas avanzan con el scroll. Si no, se deslizan a mano. */
const FIJA = '(width >= 64rem) and (height >= 40rem) and (prefers-reduced-motion: no-preference)'
/** Scroll adicional al que recorre la fila: da tiempo de ver los tres productos de cada tienda. */
const PAUSA = 500

const entre = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

function TarjetaTienda({ tienda: t, productos, activo }: { tienda: Tienda; productos: Product[]; activo: number }) {
  return (
    <li className="tienda">
      <div className="tienda-foto">
        {productos.map((p, i) => (
          <img key={p.id} src={foto(p)} alt="" loading="lazy" data-activo={i === activo || undefined} style={{ objectPosition: ENFOQUE[p.id] }} />
        ))}
        {/* Pila de productos: el activo al frente y el siguiente asomado detrás. Solo el activo se puede abrir. */}
        <div className="tienda-pila">
          {productos.map((p, i) => (
            <a key={p.id} href={productHref(p.id)} inert={i !== activo} data-lugar={i === activo ? 'activo' : i < activo ? 'visto' : i === activo + 1 ? 'siguiente' : 'espera'} className="tienda-producto">
              <img src={p.image} alt="" loading="lazy" className="size-12 shrink-0 rounded-[10px] object-cover" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[14px] font-medium leading-5">{shortName[p.id] ?? p.name}</span>{' '}
                <span className="text-[14px] leading-5 text-sub">{formatCOP(p.price)}</span>
              </span>
              <Icon name="chevron-right" size={20} className="shrink-0" />
            </a>
          ))}
        </div>
      </div>
      <a href={searchHref(t.name)} className="group flex flex-col gap-1 rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent">
        <span className="flex items-center gap-2">
          <span className="text-[20px] font-medium leading-7 text-ink">{t.name}</span>
          {t.oficial && <Icon name="verify" size={16} className="shrink-0 text-link" role="img" aria-label="Tienda oficial" />}
          <span className="ml-auto"><NumberRating value={t.rating} /></span>
        </span>
        <span className="text-[14px] leading-5 text-body">{t.tagline} · {t.detail.split(' · ')[0]}</span>
        <span className="mt-1 flex min-h-7 items-center gap-1 text-[14px] font-semibold leading-5 text-ink">
          Ver tienda
          <Icon name="chevron-right" size={16} className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
        </span>
      </a>
    </li>
  )
}

/**
 * Tiendas del home (qué tiendas y productos: `tiendasHome` en data/home.ts). Cada una se presenta con lo que vende: al
 * avanzar, cambian juntos la foto y el producto. Sin temporizador: todo lo mueve el scroll, igual que en Categorías.
 */
export function Tiendas() {
  const fija = useMedia(FIJA)
  const seccion = useRef<HTMLElement>(null)
  const fila = useRef<HTMLUListElement>(null)
  const [activos, setActivos] = useState(() => tiendasHome.map(() => 0))

  useEffect(() => {
    const s = seccion.current!
    const f = fila.current!
    let sobra = 0
    let cuadro = 0
    const mover = () => {
      cuadro = 0
      const top = s.getBoundingClientRect().top
      const alto = window.innerHeight
      const p = entre(fija ? -top / (sobra + PAUSA) : (alto * 0.5 - top) / alto, 0, 1)
      f.style.transform = fija ? `translate3d(${-sobra * p}px, 0, 0)` : ''
      // Cada tienda cambia un poco después que la anterior.
      const nuevos = tiendasHome.map((t, i) => entre(Math.floor(p * (t.productos.length + 0.6) - i * 0.15), 0, t.productos.length - 1))
      setActivos((a) => (a.every((v, i) => v === nuevos[i]) ? a : nuevos))
    }
    const medir = () => {
      sobra = fija ? Math.max(0, f.offsetWidth - document.documentElement.clientWidth) : 0
      s.style.height = fija ? `calc(100svh + ${sobra + PAUSA}px)` : ''
      mover()
    }
    const pedir = () => { cuadro ||= requestAnimationFrame(mover) }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(f)
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      cancelAnimationFrame(cuadro)
      ro.disconnect()
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', medir)
    }
  }, [fija])

  // Con Tab, la tarjeta enfocada se muestra entera. Fija, la movió `transform` y hay que llevar la página a su lugar.
  const alEnfocar = (e: FocusEvent<HTMLElement>) => {
    const li = (e.target as HTMLElement).closest('li')
    if (!li || !e.target.matches(':focus-visible')) return
    const r = li.getBoundingClientRect()
    const ancho = document.documentElement.clientWidth
    if (r.left >= 0 && r.right <= ancho) return
    if (!fija) {
      fila.current!.parentElement!.scrollBy({ left: r.left < 0 ? r.left - 24 : r.right - ancho + 24, behavior: 'instant' })
      return
    }
    const s = seccion.current!
    const i = [...fila.current!.children].indexOf(li)
    const recorrido = s.offsetHeight - window.innerHeight
    window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY + (recorrido * i) / (tiendasHome.length - 1), behavior: 'instant' })
  }

  return (
    <section id="tiendas" ref={seccion} aria-labelledby="tiendas-titulo" onFocus={alEnfocar} className={fija ? 'tiendas tiendas-fija' : 'tiendas scroll-mt-32'}>
      <div className="tiendas-marco">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-2 px-canva text-center">
          <h2 id="tiendas-titulo" className="text-balance text-[24px] font-medium leading-[32px] tracking-[-0.3px] tablet:text-[32px] tablet:leading-[36px] tablet:tracking-[-0.5px] desktop:text-[44px] desktop:leading-[50px] desktop:tracking-[-0.8px]">
            Tiendas verificadas
          </h2>
          <p className="text-balance text-[16px] leading-[22px] text-body">Conoce lo mejor de cada una y compra directo a quien lo vende.</p>
        </div>
        <div className="tiendas-ventana">
          <ul ref={fila} className="tiendas-fila">
            {tiendasHome.map(({ tienda, productos }, i) => (
              <TarjetaTienda key={tienda} tienda={tiendas[tienda]} productos={productos.map((id) => allProducts[id])} activo={activos[i]} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
