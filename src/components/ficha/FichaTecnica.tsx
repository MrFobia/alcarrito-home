import { useState, type CSSProperties } from 'react'
import { Button, ListItem } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { fichaTecnica, type FilaFicha } from '../../data/ficha/ficha-tecnica'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'
import { BAJO_LA_FOTO } from './medidas'
import { conVariante, type Seleccion } from './useSeleccion'

/** `base`: filas que ya estaban; las que llegan después con «Ver más especificaciones» entran escalonadas. */
function Filas({ filas, base }: { filas: FilaFicha[]; base: number }) {
  return (
    <ul className="flex w-full flex-col">
      {filas.map(([k, v], i) => (
        <ListItem
          key={k}
          title={k}
          description={v}
          className={i >= base ? 'mov-entra' : undefined}
          style={i >= base ? ({ '--i': Math.min(i - base, 6) } as CSSProperties) : undefined}
        />
      ))}
    </ul>
  )
}

/**
 * Sección 03 · Ficha técnica sin cajas (Figma 3307:2244). Va en la columna de información; la foto es la de la galería fija.
 * Solo se pinta si el producto tiene datos.
 */
export function FichaTecnica({ product, seleccion }: { product: Product; seleccion: Seleccion }) {
  const datos = fichaTecnica[product.id]
  const ref = useReveal<HTMLElement>()
  const [completa, setCompleta] = useState(false)

  if (!datos) return null
  const extra = datos.filasExtra ?? []
  const filas = conVariante(completa ? [...datos.filas, ...extra] : datos.filas, seleccion)

  return (
    <section ref={ref} id="ficha-tecnica" aria-labelledby="ficha-tecnica-titulo" className={`reveal flex flex-col items-start gap-5 border-t border-line pt-10 desktop:border-divisor ${BAJO_LA_FOTO}`}>
      <TituloFicha id="ficha-tecnica-titulo">{datos.titulo}</TituloFicha>
      <Filas filas={filas} base={datos.filas.length} />
      {extra.length > 0 && (
        <Button variant="tertiary" size="xs" aria-expanded={completa} onClick={() => setCompleta((v) => !v)}>
          {completa ? 'Ver menos' : 'Ver más especificaciones'}
        </Button>
      )}
    </section>
  )
}
