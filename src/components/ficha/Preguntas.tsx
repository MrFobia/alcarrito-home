import { useState } from 'react'
import { Button, SearchInput } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { preguntas, type Pregunta } from '../../data/ficha/preguntas'
import { tiendaDe } from '../../data/ficha/productos'
import { useCart } from '../../cart'
import { TituloFicha } from '../ui'
import { DESKTOP, useMedia } from '../../useMedia'
import { useReveal } from '../useReveal'

const simple = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
/** Palabras que dicen de qué trata la pregunta: sin tildes, signos ni conectores. */
const claves = (t: string) => (simple(t).match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 3 && !COMUNES.has(w))
const COMUNES = new Set(['como', 'cual', 'cuanto', 'cuando', 'donde', 'para', 'pero', 'puede', 'puedo', 'pueden', 'tiene', 'este', 'esta', 'esto', 'viene', 'sirve', 'producto'])

/** Sección 06 · Preguntas sobre este producto (Figma 3328:1206); en escritorio, en la columna derecha de la ficha. Solo con datos del producto. */
export function Preguntas({ product }: { product: Product }) {
  // key: al cambiar de producto se reinicia el estado (selección, filtros, preguntas nuevas).
  return <PreguntasInterno key={product.id} product={product} />
}

function PreguntasInterno({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const { notify } = useCart()
  const desktop = useMedia(DESKTOP)
  const datos = preguntas[product.id]
  const [texto, setTexto] = useState('')
  const [nuevas, setNuevas] = useState<Pregunta[]>([])
  if (!datos) return null

  const tienda = tiendaDe(product).name
  const q = claves(texto)
  const todas = [...nuevas, ...datos.preguntas]
  const parecidas = q.length ? todas.filter((p) => q.some((w) => simple(`${p.pregunta} ${p.respuesta ?? ''}`).includes(w))) : todas
  // Mientras se escribe, primero lo ya respondido; si no hay nada parecido, la lista completa sigue a la vista.
  const sinParecidas = parecidas.length === 0
  const lista = sinParecidas ? todas : parecidas

  const preguntar = () => {
    const t = texto.trim()
    if (!t) return
    setNuevas((n) => [{ id: `nueva-${Date.now()}`, pregunta: t }, ...n])
    setTexto('')
    notify(`Enviamos tu pregunta a ${tienda}`)
  }

  return (
    <section ref={ref} className={`reveal ${desktop ? 'border-t border-white/[.14] pt-10' : 'mx-auto max-w-[1440px] px-canva pb-10 pt-8'}`} aria-labelledby="ficha-preguntas-titulo">
      <TituloFicha id="ficha-preguntas-titulo">Preguntas sobre este producto</TituloFicha>

      <div className="mt-5 flex flex-col gap-3 tablet:mt-7 tablet:h-12 tablet:flex-row tablet:items-center">
        <div className="min-w-0 tablet:flex-1" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); preguntar() } }}>
          <SearchInput
            label="Busca o escribe tu pregunta"
            placeholder={`Busca o escribe tu pregunta para ${tienda}`}
            value={texto}
            onValueChange={setTexto}
          />
        </div>
        <Button onClick={preguntar} disabled={!texto.trim()}>Preguntar</Button>
      </div>

      <p role="status" className={q.length ? 'mt-3 text-[13px] leading-5 text-[#b4b8c1]' : 'sr-only'}>
        {q.length > 0 && (sinParecidas ? `Nadie ha preguntado eso todavía. Envíala y ${tienda} te responde.` : 'Estas preguntas ya respondidas se parecen a la tuya.')}
      </p>

      <ul className="mt-6 flex flex-col">
        {lista.map((p) => (
          <li key={p.id} className="flex flex-col gap-1 border-b border-line py-3">
            <span className="text-[14px] font-semibold leading-[22px] text-[#fefefe]">{p.pregunta}</span>
            <span className="text-[13px] leading-[18px] text-[#b4b8c1]">{p.respuesta ?? `Pendiente de respuesta de ${tienda}`}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
