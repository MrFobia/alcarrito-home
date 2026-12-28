import { hrefSubcategoria, subcategorias } from '../data/home'
import { useReveal } from './useReveal'

/** Encuadre de cada foto en el recorte 4:3, por si el producto no está al centro. */
const encuadre: Record<string, string> = {
  'audífonos': '52% 50%',
  'cámara': '50% 60%',
  'reloj': '52% 50%',
  'bolso': '50% 60%',
}

/**
 * Acceso rápido a las subcategorías: tarjetas compactas, sin el formato grande de Categorías.
 * En móvil van en dos filas deslizables: ocupan la mitad que una cuadrícula de 2 y el borde de la siguiente avisa que hay más.
 */
export function Subcategorias() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="subcategorias" ref={ref} aria-labelledby="subcategorias-titulo" className="reveal mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-5 px-canva pb-8 pt-10 tablet:gap-7 desktop:pb-14 desktop:pt-16">
      <h2 id="subcategorias-titulo" className="text-[24px] font-medium leading-[32px] tracking-[-0.3px] tablet:text-[32px] tablet:leading-[36px] tablet:tracking-[-0.5px] desktop:text-[36px] desktop:leading-[44px]">
        Ve directo a lo que buscas
      </h2>
      {/* El relleno de 4 px deja sitio al anillo de foco: el contenedor deslizable lo recortaría. */}
      <ul className="-mx-canva -my-1 grid snap-x snap-mandatory scroll-px-canva list-none auto-cols-[44%] grid-flow-col grid-rows-2 gap-3 overflow-x-auto px-canva py-1 [scrollbar-width:none] tablet:mx-0 tablet:my-0 tablet:snap-none tablet:auto-cols-auto tablet:grid-flow-row tablet:grid-cols-5 tablet:grid-rows-none tablet:overflow-visible tablet:p-0 desktop:gap-4">
        {subcategorias.map((s) => (
          <li key={s.q} className="min-w-0 snap-start">
            <a
              href={hrefSubcategoria(s)}
              className="group block h-full overflow-hidden rounded-[16px] border border-solid border-line bg-card text-ink no-underline transition-colors duration-200 hover:border-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="block aspect-[4/3] overflow-hidden">
                <img
                  src={s.imagen}
                  alt=""
                  width={1504}
                  height={1002}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: encuadre[s.q] }}
                  className="block size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
                />
              </span>
              <span className="block px-3 py-3 text-[16px] font-medium leading-[22px] desktop:px-4 desktop:py-4">{s.nombre}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
