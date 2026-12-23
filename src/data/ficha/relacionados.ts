import { allProducts, type Product } from '../catalog'
import { idsDeLaTienda, tiendaDe } from './productos'
import { delCatalogo, datosMasDeTienda } from './tienda'

/** Datos de «Sección 08 · Productos relacionados»: ids de los 4 productos, en orden. */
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
  // Accesorios de Tecno Foto: los otros 4 productos de fotografía, no los del home.
  if (tiendaDe(product).name === 'Tecno Foto') return idsDeLaTienda(product, Object.values(allProducts)).filter((id) => !tienda.includes(id)).slice(0, 4)
  const sinTienda = delCatalogo(product, 4, tienda)
  const lista = sinTienda.length >= 4 ? sinTienda : delCatalogo(product, 4)
  return lista.map((p) => p.id)
}

/** Fotos de productos verticales: llenan bien la tarjeta alta y la grande. */
const VERTICALES = ['termo', 'difusor', 'sdUhs', 'sd64', 'camara', 'reloj']
/** Fotos panorámicas o de baja resolución: solo se ven bien en las tarjetas apiladas. */
const APILADAS = ['kitCreador', 'lampara', 'dialTermo', 'parlanteAtelier']

/** Reparte los 4 productos en la grilla según su foto: [grande, arriba, abajo, alta]. */
export function enGrilla(ids: string[]): string[] {
  const alta = VERTICALES.find((id) => ids.includes(id)) ?? ids[ids.length - 1]
  const resto = ids.filter((id) => id !== alta)
  const grande = resto.find((id) => !APILADAS.includes(id)) ?? resto[0]
  return [grande, ...resto.filter((id) => id !== grande), alta]
}
