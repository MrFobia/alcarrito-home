import { useMemo, useState, type CSSProperties } from 'react'
import { Button, Card, Chip, ChipGroup, Pagination, RatingBar, StarRating } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { resenasDe, type Resena } from '../../data/ficha/resenas'
import { goToProduct, productHref } from '../../router'
import { useCart } from '../../cart'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'

const POR_PAGINA = 3

/**
 * Sección 05 · Reseñas (Figma AlCarrito 2064:178674): a la izquierda el resumen con el reparto por estrellas y a la
 * derecha las fotos de compradores, los filtros y las opiniones. Solo se pinta si el producto tiene reseñas.
 */
export function Resenas({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  // El reparto tiene su propio disparador: en celular queda muy por debajo del borde que activa la sección.
  const refReparto = useReveal<HTMLDivElement>()
  const { notify } = useCart()
  const datos = useMemo(() => resenasDe(product), [product])
  const [filtroId, setFiltroId] = useState('todas')
  const [pagina, setPagina] = useState(1)
  // Las opiniones solo entran animadas después de filtrar o paginar, no en la primera carga.
  const [cambiado, setCambiado] = useState(false)
  if (!datos) return null

  const { promedio, total, distribucion, fotos, filtros } = datos
  const filtro = filtros.find((f) => f.id === filtroId) ?? filtros[0]
  const paginas = Math.ceil(filtro.total / POR_PAGINA)
  const inicio = (pagina - 1) * POR_PAGINA
  // Las páginas salen del total; mientras no haya servicio, las reseñas de ejemplo se repiten para llenarlas.
  const visibles = Array.from({ length: Math.min(POR_PAGINA, filtro.total - inicio) }, (_, i) => filtro.lista[(inicio + i) % filtro.lista.length])

  return (
    <section ref={ref} id="resenas" className="reveal flex scroll-mt-32 flex-col gap-6 px-canva py-8 desktop:py-10" aria-labelledby="ficha-resenas-titulo">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <TituloFicha id="ficha-resenas-titulo">{datos.titulo}</TituloFicha>
        <p className="text-[14px] font-light leading-5 text-body">{total} reseñas</p>
      </div>

      <div className="grid items-start gap-6 desktop:grid-cols-[minmax(320px,432px)_minmax(0,1fr)]">
        <Card variant="simple" contrast="on-canva">
          <div className="flex flex-col gap-6">
            <p className="flex items-baseline gap-2">
              <span className="text-[48px] font-semibold leading-[52px] text-ink">{String(promedio).replace('.', ',')}</span>
              <span className="text-[14px] font-light leading-5 text-body">de 5</span>
            </p>
            <StarRating size="sm" readOnly value={promedio} />
            <p className="text-[16px] font-light leading-[22px] text-body">Basado en {total} reseñas</p>
            <div ref={refReparto} className="ficha-reparto flex gap-3">
              {/* El lector de pantalla ya oye «5 estrellas» en cada barra. */}
              <div aria-hidden="true" className="flex flex-col gap-2 text-[16px] font-light leading-5 text-body">
                {distribucion.map((d) => <span key={d.stars}>{d.stars}</span>)}
              </div>
              <RatingBar className="reparto min-w-0 flex-1" distribution={distribucion} label="Reseñas por cantidad de estrellas" />
            </div>
            <div className="flex flex-col gap-2">
              <Button variant="secondary" size="md" fullWidth onClick={() => notify('Podrás escribir tu reseña cuando recibas el producto')}>Escribir una reseña</Button>
              <p className="text-[14px] font-light leading-5 text-body">Solo pueden opinar quienes compraron este producto.</p>
            </div>
          </div>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-3">
            {fotos.length > 0 && (
              <>
                <h3 className="text-[16px] font-semibold leading-5 text-ink">Fotos de compradores</h3>
                <ul className="grid max-w-[528px] grid-cols-5 gap-2 tablet:gap-3" aria-label="Fotos de compradores">
                  {fotos.map((f, i) => (
                    <li key={f} className="ficha-foto aspect-square overflow-hidden rounded-[16px] tablet:rounded-[32px]">
                      <img src={f} alt={`Foto ${i + 1} de ${fotos.length}`} loading="lazy" className="size-full object-cover" />
                    </li>
                  ))}
                </ul>
              </>
            )}
            <ChipGroup
              selectionMode="single"
              aria-label="Filtrar reseñas"
              value={[filtro.id]}
              onValueChange={(v) => {
                if (!v[0]) return
                setFiltroId(v[0])
                setPagina(1)
                setCambiado(true)
              }}
              className="flex flex-wrap gap-2"
            >
              {filtros.map((f) => (
                <Chip key={f.id} value={f.id} icon={false}>{f.id === 'fotos' || f.id === 'cinco' ? `${f.texto} (${f.total})` : f.texto}</Chip>
              ))}
            </ChipGroup>
          </div>
          <ul key={`${filtro.id}-${pagina}`} className="flex flex-col gap-4" aria-label="Opiniones">
            {visibles.map((r, i) => (
              <li key={r.nombre} className={cambiado ? 'mov-entra flex' : 'flex'} style={{ '--i': i } as CSSProperties}>
                <Opinion resena={r} />
              </li>
            ))}
          </ul>
          {paginas > 1 && (
            <div className="flex justify-center">
              <Pagination type="numeric" page={pagina} totalPages={paginas} onPageChange={(n) => { setPagina(n); setCambiado(true) }} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Opinion({ resena: r }: { resena: Resena }) {
  const { otroId } = r
  return (
    <Card variant="simple" contrast="on-canva">
      <article className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="min-w-0 text-[16px] font-semibold leading-5 text-ink">{r.nombre}</h3>
          <p className="shrink-0 text-[14px] font-light leading-5 text-body">{r.fecha}</p>
        </div>
        <StarRating size="sm" readOnly value={r.estrellas} />
        <p className="text-[16px] font-light leading-[22px] text-body">{r.texto}</p>
        <p className="flex flex-wrap items-center gap-x-1 text-[14px] font-light leading-5 text-body">
          Compró:{' '}
          {otroId ? (
            <Button variant="tertiary" size="xs" href={productHref(otroId)} onClick={(e) => { e.preventDefault(); goToProduct(otroId) }}>{r.compro}</Button>
          ) : (
            r.compro
          )}
        </p>
      </article>
    </Card>
  )
}
