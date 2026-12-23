import { useMemo, useState } from 'react'
import { Avatar, Button, Chip, ChipGroup, NumberRating, Pagination, StarRating } from 'antonia-bookcase'
import { allProducts, formatCOP, type Product } from '../../data/catalog'
import { resenas, type Resena } from '../../data/ficha/resenas'
import { goToProduct } from '../../router'
import { useReveal } from '../useReveal'

const POR_PAGINA = 3
type Filtro = 'todas' | 'fotos' | 'cinco' | 'bateria'

const cumple: Record<Filtro, (r: Resena) => boolean> = {
  todas: () => true,
  fotos: (r) => !!r.conFotos,
  cinco: (r) => r.rating === 5,
  bateria: (r) => /bater[ií]a/i.test(r.texto),
}

const sinDestino = (e: { preventDefault: () => void }) => e.preventDefault()

/** Sección 05 · Reseñas de la cámara (Figma 3328:918). Solo con datos del producto. */
export function Resenas({ product }: { product: Product }) {
  // key: al cambiar de producto se reinicia el estado (selección, filtros, preguntas nuevas).
  return <ResenasInterno key={product.id} product={product} />
}

function ResenasInterno({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const datos = resenas[product.id]
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [pagina, setPagina] = useState(1)
  const lista = useMemo(() => (datos ? datos.resenas.filter(cumple[filtro]) : []), [datos, filtro])
  if (!datos) return null

  const paginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA))
  const actual = Math.min(pagina, paginas)
  const visibles = lista.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA)
  const filtros: { id: Filtro; label: string }[] = [
    { id: 'todas', label: `Todas (${datos.total})` },
    { id: 'fotos', label: `Con fotos (${datos.conFotos})` },
    { id: 'cinco', label: '5 estrellas' },
    { id: 'bateria', label: 'Batería' },
  ]

  return (
    <section ref={ref} className="reveal mx-auto max-w-[1440px] px-canva pb-[18px] pt-8 desktop:pt-10" aria-labelledby="ficha-resenas-titulo">
      <div className="flex flex-col items-start gap-1 tablet:h-12 tablet:flex-row tablet:items-end tablet:justify-between">
        <h2 id="ficha-resenas-titulo" className="text-[24px] font-semibold leading-8 tablet:text-[28px] tablet:leading-9 text-[#fefefe]">{datos.titulo}</h2>
        <Button variant="tertiary" size="sm" href="#" onClick={sinDestino}>Ver todas ({datos.total})</Button>
      </div>

      <div className="mt-5 flex flex-col items-start gap-5 desktop:mt-7 desktop:min-h-[72px] desktop:flex-row desktop:items-center desktop:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <span className="w-14 text-[40px] font-bold leading-[52px] text-[#fefefe]">{String(datos.promedio).replace('.', ',')}</span>
          <div className="flex flex-col gap-1">
            <StarRating size="sm" readOnly value={Math.round(datos.promedio)} label={`${datos.promedio} de 5`} />
            <span className="text-[13px] leading-[18px] text-[#b4b8c1]">de 5 · {datos.total} opiniones verificadas</span>
          </div>
          <Button variant="secondary" size="sm" href="#" onClick={sinDestino}>Escribir una reseña</Button>
        </div>
        <ChipGroup
          selectionMode="single"
          aria-label="Filtrar reseñas"
          value={[filtro]}
          onValueChange={(v) => {
            if (v[0]) {
              setFiltro(v[0] as Filtro)
              setPagina(1)
            }
          }}
          className="flex flex-wrap gap-2"
        >
          {filtros.map((f) => (
            <Chip key={f.id} value={f.id} icon={false}>{f.label}</Chip>
          ))}
        </ChipGroup>
      </div>

      <div className="mt-8 flex flex-col gap-6 desktop:mt-10 desktop:min-h-[196px] desktop:flex-row desktop:items-stretch desktop:gap-8">
        {visibles.length === 0 && <p className="text-[14px] leading-[22px] text-[#b4b8c1]">No hay reseñas con este filtro.</p>}
        {visibles.map((r, i) => {
          const v = r.variante
          const ficha = v.id && allProducts[v.id] ? v.id : null
          return (
            <div key={r.id} className="contents">
              {i > 0 && <div className="h-px self-stretch bg-line desktop:h-auto desktop:w-px" aria-hidden="true" />}
              <article className="flex w-full flex-col desktop:min-w-0 desktop:max-w-[396px] desktop:flex-1 items-start gap-4">
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar variant={r.avatar ? 'photo' : 'initials'} size="md" src={r.avatar} name={r.nombre} badge />
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[16px] font-semibold leading-5 text-white">{r.nombre}</span>
                      <span className="text-[12px] leading-5 text-[#8f94a1]">{r.ciudad}</span>
                    </div>
                  </div>
                  <NumberRating value={r.rating} />
                </div>
                <p className="text-[14px] leading-[22px] text-[#c7ccd6]">{r.texto}</p>
                <div className="flex items-center gap-3 pt-[10px]">
                  <img src={v.image} alt="" className="size-11 shrink-0 rounded-[10px] object-cover" />
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[13px] font-medium leading-[22px] text-white">{v.nombre} · {formatCOP(v.precio)}</span>
                    {ficha && (
                      <Button variant="tertiary" size="xs" className="!min-w-0 !justify-start !px-0" href={`#/producto/${ficha}`} onClick={(e) => { e.preventDefault(); goToProduct(ficha) }}>
                        Ver variante
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            </div>
          )
        })}
      </div>

      <div className="mt-8 flex desktop:mt-11 justify-center">
        <Pagination type="numeric" page={actual} totalPages={paginas} onPageChange={setPagina} />
      </div>
    </section>
  )
}
