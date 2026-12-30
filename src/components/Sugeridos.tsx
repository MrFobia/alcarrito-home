import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Button } from 'antonia-bookcase'
import { allProducts, type Product } from '../data/catalog'
import { sugeridos } from '../data/home'
import { TABLET, WIDE, useMedia } from '../useMedia'
import { ProductCard } from './ProductCard'
import { useReveal } from './useReveal'

/** Van siempre en pareja: fotos pequeñas (en grande se ven borrosas) o apaisadas (en grande el recorte se come el producto). */
const EN_PEQUENA = new Set(['camaraDV', 'lampara', 'parlanteAtelier', 'dialTermo', 'parlante', 'libreta', 'kitCreador', 'sd64'])

const lista = sugeridos.map((id) => allProducts[id]).filter(Boolean)
// 8 grandes y 8 pequeñas (4 parejas), cada grupo en el orden de los datos.
const grandes = lista.filter((p) => !EN_PEQUENA.has(p.id)).slice(0, 8)
const pequenas = lista.filter((p) => !grandes.includes(p))

/** Un número es el alto de una card grande; `PAR`, una fila de dos pequeñas de 240. */
const PAR = 'par'
type Bloque = number | typeof PAR

/*
 * Cada columna de una misma disposición suma igual (mismos bloques y mismo total de alturas), por eso terminan
 * alineadas. Si cambia un número, hay que compensarlo en la misma columna.
 */
// 3 columnas: 1640 px de bloques + 3 separaciones.
const TRES: Bloque[][] = [
  [560, PAR, 380, 460],
  [PAR, 600, PAR, 560],
  [460, 560, PAR, 380],
]
// 2 columnas (y móvil, una detrás de otra): 2120 px de bloques + 5 separaciones.
const DOS: Bloque[][] = [
  [480, PAR, 360, PAR, 420, 380],
  [PAR, 420, 460, PAR, 360, 400],
]

/** Reparte los productos en los huecos, columna por columna. */
function llenar(columnas: Bloque[][]) {
  let g = 0
  let s = 0
  return columnas.map((col) =>
    col.map((b) =>
      b === PAR ? { alto: 240, items: pequenas.slice(s, (s += 2)) } : { alto: b, items: grandes.slice(g, ++g) },
    ),
  )
}

const COLUMNAS_TRES = llenar(TRES)
const COLUMNAS_DOS = llenar(DOS)

function Columna({ bloques }: { bloques: { alto: number; items: Product[] }[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-4 tablet:gap-5">
      {bloques.map(({ alto, items }) =>
        alto === 240 ? (
          <div key={items[0]?.id} className="grid grid-cols-2 gap-4 tablet:gap-5">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} height={alto} small />
            ))}
          </div>
        ) : (
          items.map((p) => <ProductCard key={p.id} product={p} height={alto} />)
        ),
      )}
    </div>
  )
}

/**
 * Sugeridos de la semana: masonry de 3 columnas desde 1280 px y de 2 desde 768. En móvil se muestra la primera
 * columna y el resto se pide con un botón, para no encadenar 16 cards.
 */
export function Sugeridos() {
  const ref = useReveal<HTMLElement>()
  const wide = useMedia(WIDE)
  const tablet = useMedia(TABLET)
  const [todos, setTodos] = useState(false)
  const resto = useRef<HTMLDivElement>(null)
  const columnas = wide ? COLUMNAS_TRES : COLUMNAS_DOS

  // Marca cada tarjeta la primera vez que se ve, escalonando las que llegan juntas (ver motion/inicio.css).
  const primera = useRef(true)
  useEffect(() => {
    const io = new IntersectionObserver((entradas) => {
      entradas
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement
          el.style.setProperty('--mov-i', String(Math.min(i, 6)))
          el.dataset.mov = primera.current ? 'sube' : 'entra'
          io.unobserve(el)
        })
      if (entradas.some((e) => e.isIntersecting)) primera.current = false
    })
    ref.current!.querySelectorAll<HTMLElement>('.pcard:not([data-mov])').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ref, wide, tablet, todos])

  const verMas = () => {
    flushSync(() => setTodos(true))
    resto.current?.querySelector<HTMLElement>('article a')?.focus()
  }

  return (
    <section
      id="feed"
      ref={ref}
      tabIndex={-1}
      aria-labelledby="sugeridos-titulo"
      className="reveal mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-5 px-canva py-8 outline-none tablet:gap-7 desktop:py-14"
    >
      <h2 id="sugeridos-titulo" className="titulo-seccion">
        Sugeridos de la semana
      </h2>
      <div className={`grid items-start gap-4 tablet:grid-cols-2 tablet:gap-5 ${wide ? 'grid-cols-[429fr_430fr_429fr]!' : ''}`}>
        <Columna bloques={columnas[0]} />
        {(tablet || todos) && (
          <div ref={resto} className="contents">
            {columnas.slice(1).map((col, i) => (
              <Columna key={i} bloques={col} />
            ))}
          </div>
        )}
      </div>
      {!tablet && !todos && (
        <Button variant="secondary" size="md" fullWidth onClick={verMas}>
          Ver más sugeridos
        </Button>
      )}
    </section>
  )
}
