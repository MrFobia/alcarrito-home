import { useEffect, useRef, type ReactNode } from 'react'
import type { Galeria } from './useGaleria'

/** Galería de móvil y tablet: se desliza con el dedo y los puntos dicen cuál se ve, sin gastar alto en miniaturas. */
export function GaleriaMovil({ galeria: { fotos, activa, verFoto }, nombre, children }: { galeria: Galeria; nombre: string; children: ReactNode }) {
  const pista = useRef<HTMLUListElement>(null)

  // Al volver desde escritorio se conserva la foto elegida.
  useEffect(() => {
    const el = pista.current!
    el.scrollLeft = activa * el.clientWidth
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ir = (i: number) => {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    pista.current!.scrollTo({ left: i * pista.current!.clientWidth, behavior })
  }

  return (
    <div className="relative size-full">
      <ul
        ref={pista}
        aria-label="Fotos del producto"
        tabIndex={0}
        onScroll={(e) => verFoto(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex size-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain -outline-offset-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-focus"
      >
        {fotos.map((f) => (
          <li key={f.foto} className="size-full shrink-0 snap-center">
            <img src={f.foto} alt={f.alt ?? nombre} className="size-full object-cover" />
          </li>
        ))}
      </ul>
      <div className="absolute right-3 top-3">{children}</div>
      {fotos.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
          <div className="pointer-events-auto flex rounded-full">
            {fotos.map((f, i) => (
              <button
                key={f.foto}
                type="button"
                onClick={() => ir(i)}
                aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
                aria-current={i === activa}
                className="group grid size-11 cursor-pointer place-items-center outline-none"
              >
                <span className={`h-2 rounded-full shadow-[var(--shadow-ds-on-card)] transition-[width] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-focus motion-reduce:transition-none ${i === activa ? 'w-5 bg-[var(--color-ds-background-general-white)]' : 'w-2 bg-[var(--color-ds-background-general-gray-fourth)]'}`} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
