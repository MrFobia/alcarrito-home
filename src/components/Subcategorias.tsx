import { universes } from '../data/catalog'
import { hrefCategoria } from '../data/home'
import { useReveal } from './useReveal'

/** Encuadre fino en el recorte 4:3 para las fotos verticales. */
const encuadre: Record<string, string> = {
  'Hogar y Muebles': '50% 58%',
  Hombre: '50% 22%',
  Electrodomésticos: '50% 55%',
}

/**
 * Acceso rápido a las 15 categorías oficiales: cuadrícula compacta 5 × 3 en escritorio/tablet.
 * En móvil va en dos filas deslizables para mostrar que hay más contenido a la derecha.
 */
export function Subcategorias() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="subcategorias" ref={ref} aria-labelledby="subcategorias-titulo" className="reveal mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-5 px-canva py-8 tablet:gap-7 desktop:py-14">
      <h2 id="subcategorias-titulo" className="titulo-seccion">
        Ve directo a lo que buscas
      </h2>
      {/* El relleno de 4 px deja sitio al anillo de foco: el contenedor deslizable lo recortaría. */}
      <ul className="-mx-canva -my-1 grid snap-x snap-mandatory scroll-px-canva list-none auto-cols-[44%] grid-flow-col grid-rows-2 gap-3 overflow-x-auto px-canva py-1 [scrollbar-width:none] tablet:mx-0 tablet:my-0 tablet:snap-none tablet:auto-cols-auto tablet:grid-flow-row tablet:grid-cols-5 tablet:grid-rows-none tablet:overflow-visible tablet:p-0 desktop:gap-4">
        {universes.map((u) => (
          <li key={u.name} className="min-w-0 snap-start">
            <a
              href={hrefCategoria(u)}
              className="group block h-full overflow-hidden rounded-[var(--ds-responsive-radius-container-on-canva)] border border-solid border-divisor bg-card text-ink no-underline transition-colors duration-200 hover:border-[var(--color-ds-border-general-hover-on-canva)] hover:bg-[var(--color-ds-background-container-hover-on-canva)]"
            >
              <span className="block aspect-[4/3] overflow-hidden">
                <img
                  src={u.image}
                  alt=""
                  width={1504}
                  height={1002}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: encuadre[u.name] }}
                  className="block size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
                />
              </span>
              <span className="block hyphens-auto break-words px-3 py-3 text-[14px] font-semibold leading-[18px] desktop:px-4 desktop:py-4 desktop:text-[16px] desktop:leading-[22px]">{u.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
