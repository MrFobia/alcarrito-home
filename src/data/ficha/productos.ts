import type { Product } from '../catalog'

/**
 * Productos que solo aparecen en la ficha de Figma (Ficha de producto, 3307:276): la Cámara digital DV HD y sus
 * accesorios de Tecno Foto. Las fotos se bajan de Figma a `src/assets/ficha/productos/<id>.jpg`.
 * Precios: los de «Más de Tecno Foto» y «Productos relacionados»; el combo tiene sus propios precios (ficha/combo.ts).
 */
const img = (id: string) => new URL(`../../assets/ficha/productos/${id}.jpg`, import.meta.url).href

export const productosFicha: Record<string, Product> = {
  camaraDV: {
    id: 'camaraDV',
    name: 'Cámara digital DV HD inteligente para foto y video, con lente gran angular desmontable',
    price: 1249900,
    oldPrice: 1469900,
    image: img('camaraDV'),
    meta: '24 MP · Video HD 1080p · Envío 24 h',
    rating: 4.7,
    category: 'Tecnología',
  },
  sd64: { id: 'sd64', name: 'Tarjeta SD 64 GB', price: 49900, image: img('sd64'), meta: 'Clase 10 · Envío 24 h', rating: 4.9, category: 'Tecnología' },
  bolsoDV: { id: 'bolsoDV', name: 'Bolso DV HD', price: 119900, image: img('bolsoDV'), meta: 'Acolchado · Envío 24 h', rating: 4.8, category: 'Tecnología' },
  kitBaterias: { id: 'kitBaterias', name: 'Kit baterías x2', price: 89900, image: img('kitBaterias'), meta: 'Recargables USB-C · Envío 24 h', rating: 4.7, category: 'Tecnología' },
  mirrorless: { id: 'mirrorless', name: 'Cámara Mirrorless SL24 Pro', price: 1499000, image: img('mirrorless'), meta: 'Lente intercambiable · Envío 24 h', rating: 4.8, category: 'Tecnología' },
  bolsoCompacto: { id: 'bolsoCompacto', name: 'Bolso compacto viajero', price: 119900, image: img('bolsoCompacto'), meta: 'Resistente al agua · Envío 24 h', rating: 4.6, category: 'Mujer' },
  sdUhs: { id: 'sdUhs', name: 'Tarjeta SD UHS-I 64 GB', price: 49900, image: img('sdUhs'), meta: 'UHS-I · Envío 24 h', rating: 4.8, category: 'Tecnología' },
  kitCreador: {
    id: 'kitCreador',
    name: 'Kit Creador Completo DV HD + Trípode + Micrófono',
    price: 1389000,
    image: img('kitCreador'),
    meta: 'Cámara, trípode y micrófono · Envío 24 h',
    rating: 4.9,
    category: 'Entretenimiento',
  },
}

/** Nombre corto para el dock, las reseñas y los combos y las cards pequeñas (Figma: «Cámara DV HD»). */
export const shortName: Record<string, string> = { camaraDV: 'Cámara DV HD', kitCreador: 'Kit Creador DV HD' }

export type Tienda = { name: string; rating: number; tagline: string; detail: string; oficial: boolean }

/** Tiendas de la ficha. Tecno Foto viene de Figma; las demás reusan las tiendas del home. */
export const tiendas: Record<string, Tienda> = {
  tecnoFoto: { name: 'Tecno Foto', rating: 4.8, tagline: 'Tecnología', detail: 'Despacho hoy desde Bogotá · Garantía local 12 meses · 99 % de entregas a tiempo', oficial: true },
  sonidoAndino: { name: 'Sonido Andino', rating: 4.8, tagline: 'Tecnología', detail: 'Despacho desde Medellín · Garantía local 12 meses', oficial: true },
  homieStudio: { name: 'Homie Studio', rating: 4.9, tagline: 'Hogar y Muebles', detail: 'Despacho desde Bogotá · Selección para tu escritorio', oficial: true },
  altosDelHuila: { name: 'Altos del Huila', rating: 4.9, tagline: 'Electrodomésticos', detail: 'Tostión semanal desde Pitalito', oficial: false },
  kanasWayuu: { name: 'Kanas Wayuu', rating: 4.8, tagline: 'Mujer', detail: 'Piezas hechas a mano en Riohacha', oficial: false },
  // El Mensajero de Papel solo vende libros: ningún producto del home es suyo. Libreta, termo, reloj y tenis son de Casa Nómada.
  casaNomada: { name: 'Casa Nómada', rating: 4.8, tagline: 'Hombre', detail: 'Despacho desde Bogotá · Empaque de regalo', oficial: true },
}

/**
 * Tienda de cada producto del home: «Más de <tienda>» muestra solo productos de esa tienda. Las piezas de la escena
 * siguen las tiendas de su popover (Sonido Andino, Homie Studio). La cámara DV HD y sus accesorios son de Tecno Foto.
 */
const tiendaPorProducto: Record<string, keyof typeof tiendas> = {
  studio: 'sonidoAndino',
  parlante: 'sonidoAndino',
  parlanteAtelier: 'sonidoAndino',
  camara: 'sonidoAndino',
  lampara: 'homieStudio',
  dialTermo: 'homieStudio',
  difusor: 'homieStudio',
  libreta: 'casaNomada',
  termo: 'casaNomada',
  reloj: 'casaNomada',
  tenis: 'casaNomada',
}

export function tiendaDe(p: Product): Tienda {
  if (p.id in productosFicha) return tiendas.tecnoFoto
  return tiendas[tiendaPorProducto[p.id] ?? 'casaNomada']
}

/** Ids de los productos de la misma tienda que `p` (sin `p`), en el orden del catálogo. */
export function idsDeLaTienda(p: Product, catalogo: Product[]): string[] {
  const t = tiendaDe(p)
  return catalogo.filter((x) => x.id !== p.id && tiendaDe(x) === t).map((x) => x.id)
}
