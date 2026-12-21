import { allProducts, products, type Product } from '../catalog'

/** Producto del combo: `price` es el precio dentro del combo (en la cámara de Figma difiere del precio normal). */
export type ComboItem = { id: string; label?: string; price: number }
export type DatosCombo = { items: ComboItem[]; esteLabel: string }

/** Figma «Se compran juntos» (3307:2375): la cámara a su precio y los accesorios con precio de combo. */
export const combos: Record<string, DatosCombo> = {
  camaraDV: {
    esteLabel: 'Esta cámara',
    items: [
      { id: 'camaraDV', label: 'Esta cámara', price: 1249900 },
      { id: 'sd64', label: 'Tarjeta SD 64 GB', price: 59900 },
      { id: 'bolsoDV', label: 'Bolso DV HD', price: 89900 },
      { id: 'kitBaterias', label: 'Kit baterías', price: 109900 },
    ],
  },
}

/** Combo de cualquier producto: el de Figma si existe; si no, el producto + 3 del catálogo del home (misma categoría primero), a precio normal. */
export function comboDe(product: Product): DatosCombo {
  if (combos[product.id]) return combos[product.id]
  const otros = Object.values(products).filter((p) => p.id !== product.id)
  const elegidos = [...otros.filter((p) => p.category === product.category), ...otros.filter((p) => p.category !== product.category)].slice(0, 3)
  return {
    esteLabel: 'Este producto',
    items: [product, ...elegidos].map((p) => ({ id: p.id, price: allProducts[p.id]?.price ?? p.price })),
  }
}
