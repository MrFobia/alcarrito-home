import type { Product } from '../catalog'
import { delCatalogo, datosMasDeTienda } from './tienda'

/** Datos de «Sección 08 · Productos relacionados»: ids de la tarjeta grande y de las tres de la derecha (la última, ancha). */
export type DatosRelacionados = { productos: string[] }

/** Contenido de Figma (3328:1413). */
export const relacionados: Record<string, DatosRelacionados> = {
  camaraDV: { productos: ['mirrorless', 'bolsoCompacto', 'sdUhs', 'kitCreador'] },
}

/** Ids de los 4 productos: los de Figma o, sin datos, del catálogo (misma categoría primero, sin los de «Más de la tienda»). */
export function idsRelacionados(product: Product): string[] {
  const propios = relacionados[product.id]
  if (propios) return propios.productos
  const tienda = datosMasDeTienda(product).productos
  const sinTienda = delCatalogo(product, 4, tienda)
  const lista = sinTienda.length >= 4 ? sinTienda : delCatalogo(product, 4)
  return lista.map((p) => p.id)
}
