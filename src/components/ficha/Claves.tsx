import { Button } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { compra } from '../../data/ficha/compra'
import { diaADia } from '../../data/ficha/dia-a-dia'
import { fichaTecnica } from '../../data/ficha/ficha-tecnica'
import { irA } from '../../scroll'

/** Productos cuya primera frase de uso no se entiende sin su pregunta: el mismo dato, dicho completo. */
const BENEFICIO: Record<string, string> = {
  kitCreador: 'Grabas video HD 1080p con el micrófono apuntando a tu voz.',
  dialTermo: 'Con el dial controlas el volumen, el brillo o el desplazamiento.',
  sd64: 'Guardas cientos de fotos y más de 9 h de video HD.',
  sdUhs: 'Grabas video 4K y tomas fotos en ráfaga, con escritura de hasta 60 MB/s.',
  bolsoDV: 'La espuma de 10 mm amortigua los golpes y el nailon repele el agua.',
  bolsoCompacto: 'Lo llevas al hombro o en el cinturón, porque la correa se quita.',
  kitBaterias: 'Cargas las dos baterías a la vez en unas 2 h por USB-C.',
}

/** Los tres datos para decidir, junto a la compra. Cada uno sale de datos que ya existen; el que falte no se pinta. */
export function Claves({ product: p }: { product: Product }) {
  const datos = fichaTecnica[p.id]
  const uso = diaADia[p.id]?.[0]?.texto ?? compra[p.id]?.sobre?.texto
  const frases = uso?.split(/(?<=\.)\s+/) ?? []
  // La nota de la talla ya está junto a las tallas.
  const beneficio = BENEFICIO[p.id] ?? frases.find((f) => !f.includes('talla')) ?? frases[0]
  const claves = [
    { titulo: 'Características', texto: datos ? datos.etiquetas.map((e) => e.texto).join(' · ') : p.meta.replace(/ · Envío 24 h$/, '') },
    { titulo: 'Beneficios', texto: beneficio },
    { titulo: 'Ficha técnica', texto: datos?.filas.slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(' · '), enlace: true },
  ].filter((c) => c.texto)

  return (
    <ul className="flex flex-col" aria-label="Lo principal del producto">
      {claves.map((c) => (
        <li key={c.titulo} className="flex flex-col items-start gap-0.5 border-t border-white/[.14] py-3">
          <h2 className="text-[13px] font-semibold leading-5 text-white">{c.titulo}</h2>
          <p className="max-w-[70ch] text-[13px] leading-5 text-[#adb8c7]">{c.texto}</p>
          {c.enlace && (
            <Button variant="tertiary" size="xs" className="!min-h-11 !min-w-0 !px-0 focus-visible:!outline-2 focus-visible:!outline-offset-2 focus-visible:!outline-solid focus-visible:!outline-accent" onClick={() => irA('ficha-tecnica')}>
              Ver ficha completa
            </Button>
          )}
        </li>
      ))}
    </ul>
  )
}
