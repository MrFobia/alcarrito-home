import { allProducts, products, type Product } from '../catalog'
import { idsDeLaTienda, tiendaDe, type Tienda } from './productos'
import { comboDe } from './combo'
import tecnoFotoFoto from '../../assets/ficha/tienda/tecnoFoto.jpg'
import tecnoFotoLogo from '../../assets/ficha/tienda/tecnoFotoLogo.png'
import huila from '../../assets/img/store-huila.png'
import kanas from '../../assets/img/store-kanas.png'
import sonido from '../../assets/img/store-sonido.png'

/** Datos de «Sección 07 · Más de <tienda>»: la tienda protagonista y los ids de sus 3 productos. */
export type DatosTienda = { tienda: Tienda; foto: string; logo?: string; productos: string[] }

/** Contenido de Figma (3328:1272): Tecno Foto con la tarjeta SD, el bolso y el kit de baterías. */
export const masDeTienda: Record<string, DatosTienda> = {
  camaraDV: { tienda: tiendaDe(allProducts.camaraDV), foto: tecnoFotoFoto, logo: tecnoFotoLogo, productos: ['sd64', 'bolsoDV', 'kitBaterias'] },
}

const logos: Record<string, string> = { 'Tecno Foto': tecnoFotoLogo, 'Sonido Andino': sonido, 'Altos del Huila': huila, 'Kanas Wayuu': kanas }

/** Productos del catálogo del home: primero los de la categoría del producto y luego el resto, sin los excluidos. */
export function delCatalogo(product: Product, cantidad: number, excluir: string[] = []): Product[] {
  const libres = Object.values(products).filter((p) => p.id !== product.id && !excluir.includes(p.id))
  const orden = [...libres.filter((p) => p.category === product.category), ...libres.filter((p) => p.category !== product.category)]
  return orden.slice(0, cantidad)
}

export function datosMasDeTienda(product: Product): DatosTienda {
  const propios = masDeTienda[product.id]
  if (propios) return propios
  const tienda = tiendaDe(product)
  // Solo productos de la misma tienda (hasta 3); la foto de la card de tienda es la del primero.
  // Tecno Foto no está en el catálogo del home: sus productos son los del combo, como en la cámara de Figma.
  const esTecnoFoto = tienda.name === 'Tecno Foto'
  const ids = esTecnoFoto ? comboDe(product).items.slice(1).map((i) => i.id) : idsDeLaTienda(product, Object.values(products)).slice(0, 3)
  return { tienda, foto: esTecnoFoto ? tecnoFotoFoto : allProducts[ids[0]]?.image ?? product.image, logo: logos[tienda.name], productos: ids }
}
