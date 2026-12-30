import { allProducts, products, type Product } from '../catalog'

/** Producto del combo: `price` es el precio dentro del combo; si es menor que el normal, se muestra el ahorro. */
export type ComboItem = { id: string; label?: string; price: number }
export type DatosCombo = { items: ComboItem[]; esteLabel: string }

/**
 * Figma «Se compran juntos» (3307:2375). Los accesorios van al precio de su ficha: en Figma cada uno tenía otro precio aquí,
 * aunque el total ($ 1.509.600) es el mismo.
 */
export const combos: Record<string, DatosCombo> = {
  camaraDV: {
    esteLabel: 'Esta cámara',
    items: [
      { id: 'camaraDV', label: 'Esta cámara', price: 1249900 },
      { id: 'sd64', label: 'Tarjeta SD 64 GB', price: 49900 },
      { id: 'bolsoDV', label: 'Bolso DV HD', price: 119900 },
      { id: 'kitBaterias', label: 'Kit baterías x2', price: 89900 },
    ],
  },
}

/** Accesorios de Tecno Foto: lo que de verdad se usa con cada uno, de la misma tienda. */
const conTecnoFoto: Record<string, string[]> = {
  mirrorless: ['sdUhs', 'bolsoCompacto', 'kitBaterias'],
  kitCreador: ['sdUhs', 'bolsoDV', 'kitBaterias'],
  sd64: ['camaraDV', 'bolsoDV', 'kitBaterias'],
  sdUhs: ['mirrorless', 'bolsoCompacto', 'kitBaterias'],
  bolsoDV: ['camaraDV', 'sd64', 'kitBaterias'],
  bolsoCompacto: ['mirrorless', 'sdUhs', 'kitBaterias'],
  kitBaterias: ['camaraDV', 'sd64', 'bolsoDV'],
}

/** Combo de cualquier producto: el de Figma o el de Tecno Foto si existe; si no, el producto + 3 del catálogo del home (misma categoría primero), a precio normal. */
export function comboDe(product: Product): DatosCombo {
  if (combos[product.id]) return combos[product.id]
  const propios = conTecnoFoto[product.id]
  if (propios) return { esteLabel: 'Este producto', items: [product.id, ...propios].map((id) => ({ id, price: allProducts[id].price })) }
  const otros = Object.values(products).filter((p) => p.id !== product.id)
  const elegidos = [...otros.filter((p) => p.category === product.category), ...otros.filter((p) => p.category !== product.category)].slice(0, 3)
  return {
    esteLabel: 'Este producto',
    items: [product, ...elegidos].map((p) => ({ id: p.id, price: allProducts[p.id]?.price ?? p.price })),
  }
}
