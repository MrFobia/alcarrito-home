import { useEffect, useMemo, useState } from 'react'
import type { Product } from '../../data/catalog'
import { compra } from '../../data/ficha/compra'
import { diaADia } from '../../data/ficha/dia-a-dia'

type Foto = { thumb: string; foto: string; alt?: string }

const url = (src: string) => new URL(src, location.href).href

/** Fotos de la ficha y cuál se ve. */
export function useGaleria(p: Product) {
  const fotos = useMemo(() => {
    const base: Foto[] = compra[p.id]?.galeria ?? [{ thumb: p.image, foto: p.image }]
    // La descripción de cada foto viene de los datos de uso del producto.
    return base.map((f) => ({ ...f, alt: diaADia[p.id]?.find((m) => url(m.imagen) === url(f.foto))?.alt }))
  }, [p])
  const [activa, verFoto] = useState(0)

  // Precarga las fotos para que el cambio no parpadee.
  useEffect(() => {
    fotos.forEach((f) => {
      new Image().src = f.foto
    })
  }, [fotos])

  return { fotos, activa, verFoto }
}

export type Galeria = ReturnType<typeof useGaleria>
