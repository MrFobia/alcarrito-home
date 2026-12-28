import { useEffect, useState } from 'react'
import { universes, type Category } from './data/catalog'

/**
 * Rutas por hash, sin dependencias: `#/producto/<id>` abre la ficha y `#/buscar?q=…&cat=…`, los resultados; cualquier otro hash (o ninguno) es el home.
 * Los hash de sección del home (`#destacado`, `#tiendas`…) siguen funcionando como anclas.
 */
export type Route = { page: 'home' } | { page: 'producto'; id: string } | { page: 'buscar'; q: string; cat?: Category }

function parse(hash: string): Route {
  const m = hash.match(/^#\/producto\/([\w-]+)/)
  if (m) return { page: 'producto', id: m[1] }
  const b = hash.match(/^#\/buscar(?:\?(.*))?$/)
  if (!b) return { page: 'home' }
  const params = new URLSearchParams(b[1])
  return { page: 'buscar', q: params.get('q')?.trim() ?? '', cat: universes.find((u) => u.category === params.get('cat'))?.category }
}

export const productHref = (id: string) => `#/producto/${id}`

export function goToProduct(id: string) {
  window.location.hash = productHref(id)
}

export function searchHref(q: string, cat?: Category) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (cat) params.set('cat', cat)
  const s = params.toString()
  return `#/buscar${s && `?${s}`}`
}

export function goToSearch(q: string, cat?: Category) {
  window.location.hash = searchHref(q, cat)
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  // Al abrir o recargar en un ancla del home (#tiendas), la sección aún no existía cuando el navegador la buscó.
  useEffect(() => {
    const { hash } = window.location
    if (/^#[\w-]+$/.test(hash)) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
  }, [])
  useEffect(() => {
    const on = () => {
      const next = parse(window.location.hash)
      setRoute((prev) => {
        // Al entrar a una ficha o volver al home, la página arranca arriba; los anclas del home no tocan el scroll.
        const changed = JSON.stringify(prev) !== JSON.stringify(next)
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
