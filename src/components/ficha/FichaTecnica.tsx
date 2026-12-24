import { useState } from 'react'
import { Button } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { fichaTecnica, type FilaFicha } from '../../data/ficha/ficha-tecnica'
import { TituloFicha } from '../ui'
import { DESKTOP, useMedia } from '../../useMedia'
import { useReveal } from '../useReveal'
import { useParallax } from '../useParallax'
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

const callout = 'absolute w-[200px] rounded-2xl tablet:w-[216px] border border-[#ffffff24] bg-[#12141a9e] px-4 py-2 text-center tablet:py-3 backdrop-blur-[12px] transition-transform duration-200 ease-out'

/**
 * Sección 03 · Lente desmontable + ficha técnica sin cajas (Figma 3307:2244). Foto con parallax y etiquetas de cristal,
 * como la escena destacada del home. En escritorio va en la columna derecha de la ficha, sin foto: es una de las de la
 * galería fija. Solo se pinta si el producto tiene datos.
 */
export function FichaTecnica({ product }: { product: Product }) {
  const datos = fichaTecnica[product.id]
  const ref = useReveal<HTMLElement>()
  const { box, img, tag } = useParallax()
  const desktop = useMedia(DESKTOP)
  const [completa, setCompleta] = useState(false)

  if (!datos) return null
  const extra = datos.filasExtra ?? []
  const filas = completa ? [...datos.filas, ...extra] : datos.filas
  const mitad = Math.ceil(filas.length / 2)

  const boton = extra.length > 0 && (
    <Button variant="tertiary" size="sm" aria-expanded={completa} onClick={() => setCompleta((v) => !v)}>
      {completa ? 'Ver menos' : 'Ver ficha técnica completa'}
    </Button>
  )

  if (desktop)
    return (
      <section ref={ref} aria-labelledby="ficha-tecnica-titulo" className="reveal flex flex-col items-start gap-5 border-t border-white/[.14] pt-10">
        <TituloFicha id="ficha-tecnica-titulo">{datos.titulo}</TituloFicha>
        <div className="w-full"><Columna filas={filas} /></div>
        {boton}
      </section>
    )

  return (
    <section ref={ref} aria-label="Ficha técnica" className="reveal mx-auto grid max-w-[1440px] items-start gap-5 px-canva py-8 tablet:gap-7">
      <div ref={box} className="relative h-[300px] w-full tablet:h-[452px] overflow-hidden rounded-[24px] bg-[#0f1217]">
        <img ref={img} src={datos.imagen} alt={datos.alt} className="absolute inset-0 size-full object-cover transition-transform duration-200 ease-out will-change-transform" />
        <div ref={tag(0)} className={`${callout} left-3 top-3 tablet:left-6 tablet:top-6`}>
          <p className="text-[11px] font-medium leading-5 text-[#9ca3af]">{datos.etiquetas[0].label}</p>
          <p className="mt-1 text-[13px] font-semibold leading-5 text-[#fefefe]">{datos.etiquetas[0].texto}</p>
        </div>
        <div ref={tag(1)} className={`${callout} bottom-3 right-3 tablet:bottom-6 tablet:right-6`}>
          <p className="text-[11px] font-medium leading-5 text-[#9ca3af]">{datos.etiquetas[1].label}</p>
          <p className="mt-1 text-[13px] font-semibold leading-5 text-[#fefefe]">{datos.etiquetas[1].texto}</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col items-start gap-[18px]">
        <TituloFicha>{datos.titulo}</TituloFicha>
        {/* 18 px de separación de la columna + 2 o 10 = 20 en móvil y 28 desde tablet, como las demás secciones. */}
        <div className="mt-0.5 grid w-full tablet:mt-2.5 gap-3 tablet:grid-cols-2 tablet:gap-8">
          <Columna filas={filas.slice(0, mitad)} />
          {/* Con las columnas apiladas, el divisor que las une. */}
          {filas.length > mitad && <div className="tablet:hidden"><Divisor /></div>}
          {filas.length > mitad && <Columna filas={filas.slice(mitad)} />}
        </div>
        {boton}
      </div>
    </section>
  )
}
