import { useState } from 'react'
import type { Product } from '../../data/catalog'
import { compra } from '../../data/ficha/compra'
import type { FilaFicha } from '../../data/ficha/ficha-tecnica'
import { irA } from '../../scroll'

/**
 * Lo que la persona eligió en la ficha: variantes y cantidad. Lo comparten la columna de compra, el combo y el dock, para
 * que los tres muestren y agreguen lo mismo.
 */
export function useSeleccion(p: Product) {
  const d = compra[p.id]
  // La talla no se elige por la persona: una preseleccionada termina en pedidos equivocados.
  const esTalla = d?.kitLabel === 'Talla'
  // Las demás arrancan en la variante que cuesta el precio del producto (la base), aunque no sea la primera de la fila.
  const [kit, setKit] = useState(esTalla ? undefined : (d?.kits?.find((k) => k.price === p.price) ?? d?.kits?.[0])?.id)
  const [color, setColor] = useState(d?.colores?.[0]?.id)
  const [qty, setQty] = useState(1)
  const [error, setError] = useState(false)

  const kitSel = d?.kits?.find((k) => k.id === kit)
  const kitBase = d?.kits?.find((k) => k.price === p.price) ?? d?.kits?.[0]
  const colorSel = d?.colores?.find((c) => c.id === color)
  const price = kitSel?.price ?? p.price
  const variant = [kitSel && (esTalla ? `Talla ${kitSel.label}` : kitSel.label), colorSel?.label].filter(Boolean).join(' · ') || undefined
  const falta = esTalla && !kitSel

  return {
    kitSel,
    colorSel,
    /** Variantes con las que está escrita la ficha técnica. */
    base: { kit: kitBase?.label, color: d?.colores?.[0]?.label },
    qty,
    price,
    variant,
    falta,
    error: error && falta,
    setKit,
    setColor,
    setQty,
    /** El producto tal como va al carrito: con su variante y el precio de esa variante. */
    producto: { ...p, price, variant } satisfies Product,
    /** true si ya se puede agregar; si falta la talla, marca el error y lleva a la fila para elegirla. */
    validar: () => {
      if (!falta) return true
      setError(true)
      irA('ficha-variante', 'center')
      document.querySelector<HTMLElement>('#ficha-variante button, #ficha-variante input')?.focus({ preventScroll: true })
      return false
    },
  }
}

export type Seleccion = ReturnType<typeof useSeleccion>

/** La ficha técnica con lo elegido: la fila que muestra la variante base («Capacidad: 64 GB») pasa a la seleccionada. */
export function conVariante(filas: FilaFicha[], { base, kitSel, colorSel }: Seleccion): FilaFicha[] {
  return filas.map(([k, v]) => {
    if (v === base.kit && kitSel) return [k, kitSel.label]
    if (v === base.color && colorSel) return [k, colorSel.label]
    return [k, v]
  })
}
