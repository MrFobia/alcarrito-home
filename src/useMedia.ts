import { useCallback, useSyncExternalStore } from 'react'

/** Breakpoints de CAOS (tokens.css): móvil por debajo de 768 px, tablet desde 768 y escritorio desde 1024. */
export const TABLET = '(width >= 48rem)'
export const DESKTOP = '(width >= 64rem)'
/** Desde 1280 px las cards usan las filas de Figma; misma medida que la variante `wide:`. */
export const WIDE = '(width >= 80rem)'
/** El lienzo de Figma: la escena con puntos en px fijos (1328 de ancho) solo cabe desde aquí. */
export const LIENZO = '(width >= 90rem)'

/**
 * Para lo que cambia de estructura entre tamaños. CAOS pide no reordenar con CSS (`order`): si el orden de lectura
 * cambia en móvil, cambia el orden del DOM. Lo que solo cambia de medida va con las variantes `tablet:`, `desktop:` y `wide:`.
 */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const mq = matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches)
}
