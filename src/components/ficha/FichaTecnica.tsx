import { useState } from 'react'
import { Button } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { fichaTecnica, type FilaFicha } from '../../data/ficha/ficha-tecnica'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'
import { BAJO_LA_FOTO } from './medidas'
import divisor from '../../assets/ficha/ficha-tecnica/divisor.svg'

/** Divisor de 0,5 px de Figma: no ocupa alto, la línea queda centrada en una caja de 0. */
function Divisor() {
  return (
    <div aria-hidden="true" className="relative h-0 w-full shrink-0">
      <img src={divisor} alt="" className="absolute inset-x-0 -top-[0.25px] block h-[0.5px] w-full max-w-none" />
    </div>
  )
}

function Columna({ filas }: { filas: FilaFicha[] }) {
  return (
    <dl className="flex min-w-0 flex-col gap-3">
      {filas.map(([k, v], i) => (
        <div key={k} className="flex flex-col gap-3">
          {i > 0 && <Divisor />}
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[13px] font-normal leading-5 text-[#99a3b2]">{k}</dt>
            <dd className="text-right text-[13px] font-semibold leading-5 text-white">{v}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}

/**
 * Sección 03 · Ficha técnica sin cajas (Figma 3307:2244). Va en la columna de información; la foto es la de la galería fija.
 * Solo se pinta si el producto tiene datos.
 */
export function FichaTecnica({ product }: { product: Product }) {
  const datos = fichaTecnica[product.id]
  const ref = useReveal<HTMLElement>()
  const [completa, setCompleta] = useState(false)

  if (!datos) return null
  const extra = datos.filasExtra ?? []
  const filas = completa ? [...datos.filas, ...extra] : datos.filas

  return (
    <section ref={ref} id="ficha-tecnica" aria-labelledby="ficha-tecnica-titulo" className={`reveal flex flex-col items-start gap-5 border-t border-white/[.14] pt-10 ${BAJO_LA_FOTO}`}>
      <TituloFicha id="ficha-tecnica-titulo">{datos.titulo}</TituloFicha>
      <div className="w-full"><Columna filas={filas} /></div>
      {extra.length > 0 && (
        <Button variant="tertiary" size="sm" aria-expanded={completa} onClick={() => setCompleta((v) => !v)}>
          {completa ? 'Ver menos' : 'Ver ficha técnica completa'}
        </Button>
      )}
    </section>
  )
}
