import { useEffect, useMemo, useState } from 'react'
import type { Product } from '../../data/catalog'
import { compra } from '../../data/ficha/compra'
import { diaADia } from '../../data/ficha/dia-a-dia'

type Foto = { thumb: string; foto: string; alt?: string }

const url = (src: string) => new URL(src, location.href).href

/**
 * Fotos de la ficha y cuál se ve. En escritorio la galería queda fija mientras se lee la columna derecha, así que
 * «Así es en el día a día» muestra ahí la foto de cada respuesta en vez de tener una propia.
 */
export function useGaleria(p: Product) {
  const { fotos, deMomento } = useMemo(() => {
    const fotos: Foto[] = [...(compra[p.id]?.galeria ?? [{ thumb: p.image, foto: p.image }])]
    // Casi todas las fotos del día a día ya están en la galería; la que falte se agrega al final.
    const deMomento = (diaADia[p.id] ?? []).map((m) => {
      const i = fotos.findIndex((f) => url(f.foto) === url(m.imagen))
      if (i >= 0) {
        fotos[i] = { ...fotos[i], alt: m.alt }
        return i
      }
      return fotos.push({ thumb: m.imagen, foto: m.imagen, alt: m.alt }) - 1
    })
    return { fotos, deMomento }
  }, [p])
  const [{ activa, momento }, setVista] = useState<{ activa: number; momento?: number }>({ activa: 0 })

  // Precarga las fotos para que el cambio no parpadee.
  useEffect(() => {
    fotos.forEach((f) => {
      new Image().src = f.foto
    })
  }, [fotos])

  return {
    fotos,
    activa,
    /** Respuesta de «Así es en el día a día» que puso la foto actual; undefined si se eligió con las miniaturas. */
    momento,
    verFoto: (i: number) => setVista({ activa: i }),
    verMomento: (i: number) => setVista({ activa: deMomento[i], momento: i }),
  }
}

export type Galeria = ReturnType<typeof useGaleria>
