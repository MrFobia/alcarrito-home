import { useState } from 'react'
import { Button, SearchInput } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { preguntas, type Pregunta } from '../../data/ficha/preguntas'
import { tiendaDe } from '../../data/ficha/productos'
import { useReveal } from '../useReveal'

/** Sección 06 · Preguntas sobre este producto (Figma 3328:1206). Solo con datos del producto. */
export function Preguntas({ product }: { product: Product }) {
  // key: al cambiar de producto se reinicia el estado (selección, filtros, preguntas nuevas).
  return <PreguntasInterno key={product.id} product={product} />
}

function PreguntasInterno({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const datos = preguntas[product.id]
  const [texto, setTexto] = useState('')
  const [nuevas, setNuevas] = useState<Pregunta[]>([])
  if (!datos) return null

  const tienda = tiendaDe(product).name
  const q = texto.trim().toLowerCase()
  const todas = [...nuevas, ...datos.preguntas]
  const lista = q ? todas.filter((p) => p.pregunta.toLowerCase().includes(q) || p.respuesta?.toLowerCase().includes(q)) : todas

  const preguntar = () => {
    const t = texto.trim()
    if (!t) return
    setNuevas((n) => [{ id: `nueva-${Date.now()}`, pregunta: t }, ...n])
    setTexto('')
  }

  return (
    <section ref={ref} className="reveal mx-auto max-w-[1440px] px-canva pb-10 pt-8 desktop:pb-[59px] desktop:pt-10" aria-labelledby="ficha-preguntas-titulo">
      <div className="flex flex-col items-start gap-1 tablet:h-12 tablet:flex-row tablet:items-end tablet:justify-between">
        <h2 id="ficha-preguntas-titulo" className="text-[24px] font-semibold leading-8 tablet:text-[28px] tablet:leading-9 text-[#fefefe]">Preguntas sobre este producto</h2>
        <Button variant="tertiary" size="sm" href="#" onClick={(e) => e.preventDefault()}>Ver las {datos.total} preguntas</Button>
      </div>

      <div className="mt-5 flex flex-col gap-3 tablet:mt-6 tablet:h-12 tablet:flex-row tablet:items-center">
        <div className="min-w-0 tablet:flex-1" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); preguntar() } }}>
          <SearchInput
            label="Escribe tu pregunta"
            placeholder={`Escribe tu pregunta para ${tienda} (ej. ¿incluye memoria o micrófono?)`}
            value={texto}
            onValueChange={setTexto}
          />
        </div>
        <Button onClick={preguntar}>Preguntar</Button>
      </div>

      <ul className="mt-6 flex flex-col">
        {lista.map((p) => (
          <li key={p.id} className="flex flex-col gap-1 border-b border-line py-[7px]">
            <span className="text-[14px] font-semibold leading-[22px] text-[#fefefe]">{p.pregunta}</span>
            <span className="text-[13px] leading-[18px] text-[#b4b8c1]">{p.respuesta ?? `Pendiente de respuesta de ${tienda}`}</span>
          </li>
        ))}
        {lista.length === 0 && <li className="py-3 text-[13px] leading-[22px] text-[#b4b8c1]">No encontramos preguntas con ese texto.</li>}
      </ul>
    </section>
  )
}
