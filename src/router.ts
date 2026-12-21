import { useEffect, useState } from 'react'

/**
 * Rutas por hash, sin dependencias: `#/producto/<id>` abre la ficha; cualquier otro hash (o ninguno) es el home.
 * Los hash de sección del home (`#destacado`, `#tiendas`…) siguen funcionando como anclas.
 */
export type Route = { page: 'home' } | { page: 'producto'; id: string }

function parse(hash: string): Route {
  const m = hash.match(/^#\/producto\/([\w-]+)/)
  return m ? { page: 'producto', id: m[1] } : { page: 'home' }
}

export const productHref = (id: string) => `#/producto/${id}`

export function goToProduct(id: string) {
  window.location.hash = productHref(id)
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const on = () => {
      const next = parse(window.location.hash)
      setRoute((prev) => {
        // Al entrar a una ficha o volver al home, la página arranca arriba; los anclas del home no tocan el scroll.
        const changed = prev.page !== next.page || (next.page === 'producto' && prev.page === 'producto' && prev.id !== next.id)
        if (changed) {
          const anchor = next.page === 'home' && /^#[\w-]+$/.test(window.location.hash) ? window.location.hash : null
          window.scrollTo({ top: 0, behavior: 'instant' })
          // Desde una ficha a un ancla del home (#destacado): esperar a que el home se pinte y bajar a la sección.
          if (anchor) setTimeout(() => document.querySelector(anchor)?.scrollIntoView(), 60)
        }
        return changed ? next : prev
      })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
