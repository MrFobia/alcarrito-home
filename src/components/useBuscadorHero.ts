import { useLayoutEffect, useRef } from 'react'

/** Lugar del buscador en el hero del home; el buscador real vive en el encabezado. */
export const BUSCADOR_HERO = 'buscador-hero'

// Distancia al encabezado, en px, entre la que el buscador pasa del ancho del hero al del encabezado.
const EMPIEZA = 220
const TERMINA = 60
// Ancho máximo en el encabezado (el mismo del hero) y alto del Search input en cada lugar: Size=lg y Size=sm.
const ANCHO = 720
const ALTO_HERO = 64
const ALTO_ENCABEZADO = 48

/**
 * En el home el buscador arranca sobre el hero y sube con la página hasta encajar en el encabezado; al volver arriba se
 * despega. Es un solo campo que se mueve, así no se pierden el texto ni el foco. `hueco` es su lugar en el encabezado,
 * `caja` el buscador, `fondo` (opcional) la franja que aparece detrás al encajar y `nav` (opcional) la navegación que
 * ocupa el hueco y se desvanece antes de que llegue.
 */
export function useBuscadorHero(activo: boolean, version: unknown) {
  const hueco = useRef<HTMLDivElement>(null)
  const caja = useRef<HTMLDivElement>(null)
  const fondo = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const destino = document.getElementById(BUSCADOR_HERO)
    const h = hueco.current
    const c = caja.current
    const f = fondo.current
    const n = nav.current
    if (!activo || !destino?.parentElement || !h || !c) return

    const ubicar = () => {
      const a = destino.getBoundingClientRect()
      const b = h.getBoundingClientRect()
      const falta = Math.max(0, a.top - b.top)
      const p = Math.min(1, Math.max(0, (EMPIEZA - falta) / (EMPIEZA - TERMINA)))
      const t = p * p * (3 - 2 * p)
      const entre = (hero: number, encabezado: number) => hero + (encabezado - hero) * t
      const ancho = Math.min(ANCHO, b.width)
      c.style.position = 'absolute'
      c.style.left = '0'
      c.style.top = '0'
      c.style.width = `${entre(a.width, ancho)}px`
      c.style.transform = `translate(${entre(a.left - b.left, (b.width - ancho) / 2)}px, ${falta}px)`
      c.style.setProperty('--alto', `${entre(ALTO_HERO, ALTO_ENCABEZADO)}px`)
      c.dataset.lugar = falta > 0 ? 'hero' : 'encabezado'
      if (n) {
        n.style.opacity = `${Math.max(0, 1 - p * 2)}`
        n.inert = p >= 0.5
      }
      if (f) f.style.opacity = falta > 0 ? '0' : '1'
    }
    ubicar()

    const tamano = new ResizeObserver(ubicar)
    tamano.observe(h.closest('header')!)
    tamano.observe(h)
    tamano.observe(destino.parentElement)
    // El hero mueve su contenido con el scroll después de este aviso: se vuelve a medir cuando cambia su estilo.
    const estilo = new MutationObserver(ubicar)
    estilo.observe(destino.parentElement, { attributes: true, attributeFilter: ['style'] })
    window.addEventListener('scroll', ubicar, { passive: true })
    window.addEventListener('resize', ubicar)
    return () => {
      tamano.disconnect()
      estilo.disconnect()
      window.removeEventListener('scroll', ubicar)
      window.removeEventListener('resize', ubicar)
      c.removeAttribute('style')
      delete c.dataset.lugar
    }
  }, [activo, version])

  return { hueco, caja, fondo, nav }
}
