import { useState } from 'react'
import { ButtonLink, ListItem } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { fichaTecnica, type FilaFicha } from '../../data/ficha/ficha-tecnica'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'
import { BAJO_LA_FOTO } from './medidas'

function Filas({ filas }: { filas: FilaFicha[] }) {
  return (
    <ul className="flex w-full flex-col">
      {filas.map(([k, v]) => (
        <ListItem key={k} title={k} description={v} />
      ))}
    </ul>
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
    <section ref={ref} id="ficha-tecnica" aria-labelledby="ficha-tecnica-titulo" className={`reveal flex flex-col items-start gap-5 border-t border-line pt-10 desktop:border-divisor ${BAJO_LA_FOTO}`}>
      <TituloFicha id="ficha-tecnica-titulo">{datos.titulo}</TituloFicha>
      <Filas filas={filas} />
      {extra.length > 0 && (
        <ButtonLink iconRight={false} aria-expanded={completa} onClick={() => setCompleta((v) => !v)}>
          {completa ? 'Ver menos' : 'Ver ficha técnica completa'}
        </ButtonLink>
      )}
    </section>
  )
}
