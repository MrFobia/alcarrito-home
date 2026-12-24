import { Card } from 'antonia-bookcase'
import type { Product } from '../../data/catalog'
import { diaADia } from '../../data/ficha/dia-a-dia'
import { DESKTOP, useMedia } from '../../useMedia'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'
import type { Galeria } from './useGaleria'
import textura from '../../assets/ficha/conoce/textura-line-2.svg'

/**
 * Sección 02 · Así es en el día a día: tres respuestas para decidir la compra, siempre visibles. Al pasar el mouse
 * por una (o tocarla), la foto cambia a la que la muestra. En escritorio va en la columna derecha de la ficha y usa la
 * galería fija de la izquierda; en móvil y tablet tiene su propia foto entre el título y la lista, para que el cambio se
 * vea al tocar.
 */
export function DiaADia({ product, galeria }: { product: Product; galeria: Galeria }) {
  const momentos = diaADia[product.id]
  const ref = useReveal<HTMLElement>()
  const desktop = useMedia(DESKTOP)

  if (!momentos) return null
  // Con foto propia siempre hay una respuesta activa; con la galería, solo si la foto que se ve la puso una respuesta.
  const activo = galeria.momento ?? (desktop ? undefined : 0)
  const actual = momentos[activo ?? 0]

  const titulo = <TituloFicha id="dia-a-dia-titulo" className="relative">Así es en el día a día</TituloFicha>
  const foto = <Card variant="photo" contrast="on-card" interactive veil={false} src={actual.imagen} alt={actual.alt} className="relative !h-[300px] !w-full tablet:!h-[472px]" />
  const lista = (
    <ul className="relative flex min-w-0 flex-col">
      {momentos.map((m, i) => {
        const on = activo === undefined || i === activo
        return (
          <li key={m.titulo} className="border-t border-white/[.14]">
            <button
              type="button"
              aria-pressed={i === activo}
              // Con mouse basta pasar por encima; con teclado, llegar con Tab. El clic queda para pantallas táctiles, sin hover.
              onPointerEnter={(e) => e.pointerType === 'mouse' && galeria.verMomento(i)}
              onFocus={() => galeria.verMomento(i)}
              onClick={() => galeria.verMomento(i)}
              className="flex w-full cursor-default flex-col gap-1.5 py-5 text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className={`text-[18px] font-medium leading-[26px] transition-colors tablet:text-[20px] ${on ? 'text-white' : 'text-[#9ca3af]'}`}>{m.titulo}</span>
              <span className={`max-w-[60ch] text-[14px] leading-[21px] transition-colors ${on ? 'text-[#c7ccd6]' : 'text-[#8f99a8]'}`}>{m.texto}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )

  if (desktop)
    return (
      <section ref={ref} id="dia-a-dia" aria-labelledby="dia-a-dia-titulo" className="reveal flex scroll-mt-28 flex-col gap-5">
        {titulo}
        {lista}
      </section>
    )

  return (
    <section ref={ref} id="dia-a-dia" aria-labelledby="dia-a-dia-titulo" className="reveal relative mx-auto grid max-w-[1440px] scroll-mt-24 gap-5 overflow-hidden px-canva py-8 tablet:gap-7">
      <img src={textura} alt="" aria-hidden="true" className="pointer-events-none absolute left-[-60px] top-0 h-[620px] w-[1560px] max-w-none opacity-[0.08]" />
      {titulo}
      {foto}
      {lista}
    </section>
  )
}
