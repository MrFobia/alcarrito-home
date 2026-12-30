import { Button } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { claves as puntos } from '../../data/ficha/claves'
import { fichaTecnica } from '../../data/ficha/ficha-tecnica'
import { irA } from '../../scroll'
import { conVariante, type Seleccion } from './useSeleccion'

/**
 * Los tres datos para decidir, junto a la compra: características, beneficios y especificaciones. El tercero resume la
 * ficha técnica y lleva a ella, con otro título para que «Ficha técnica» sea solo la sección. El que falte no se pinta.
 */
export function Claves({ product: p, seleccion }: { product: Product; seleccion: Seleccion }) {
  const datos = fichaTecnica[p.id]
  const punto = puntos[p.id]
  const filas = datos && punto ? conVariante(datos.filas, seleccion).filter(([k]) => punto.filas.includes(k)) : []
  const claves = [
    { titulo: 'Características', texto: datos ? datos.etiquetas.map((e) => e.texto).join(' · ') : p.meta.replace(/ · Envío 24 h$/, '') },
    { titulo: 'Beneficios', texto: punto?.beneficio },
    { titulo: 'Especificaciones', texto: filas.map(([k, v]) => `${k}: ${v.replaceAll(' · ', ', ')}`).join(' · '), enlace: true },
  ].filter((c) => c.texto)

  return (
    <ul className="flex flex-col" aria-label="Lo principal del producto">
      {claves.map((c) => (
        <li key={c.titulo} className="flex flex-col items-start gap-0.5 border-t border-line py-3 desktop:border-divisor">
          <p className="text-[14px] font-semibold leading-5 text-ink">{c.titulo}</p>
          <p className="max-w-[70ch] text-[14px] font-light leading-5 text-apoyo">{c.texto}</p>
          {c.enlace && (
            <Button variant="tertiary" size="xs" onClick={() => irA('ficha-tecnica')}>
              Ver ficha técnica
            </Button>
          )}
        </li>
      ))}
    </ul>
  )
}
