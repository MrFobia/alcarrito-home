/**
 * Contenido editable del home: subcategorías destacadas, sugeridos de la semana y banner de temporada.
 * Para cambiar de temporada basta con editar `temporada`; el componente no cambia.
 */
import { type Category, type universes } from './catalog'
import { categorias } from './buscar'
import { searchHref } from '../router'
import audifonos from '../assets/ficha/relleno/tecnologia/studio-oscura.jpg'
import parlantes from '../assets/ficha/relleno/tecnologia/parlante-oscura.jpg'
import camaras from '../assets/ficha/relleno/tecnologia/mirrorless-oscura.jpg'
import lamparas from '../assets/ficha/relleno/hogar/lampara-oscura.jpg'
import difusores from '../assets/ficha/relleno/hogar/difusor-oscura.jpg'
import libretas from '../assets/ficha/relleno/hogar/libreta-oscura.jpg'
import termos from '../assets/ficha/relleno/hogar/termo-oscura.jpg'
import relojes from '../assets/ficha/relleno/hogar/reloj-oscura.jpg'
import tenis from '../assets/ficha/relleno/hogar/tenis-oscura.jpg'
import bolsos from '../assets/ficha/relleno/accesorios/bolsoDV-oscura.jpg'

export type Subcategoria = { nombre: string; /** Lo que se busca al entrar; siempre tiene resultados. */ q: string; imagen: string; categorias: Category[] }

export const subcategorias: Subcategoria[] = [
  { nombre: 'Audífonos', q: 'audífonos', imagen: audifonos, categorias: ['Ofertas del Mes', 'Tecnología'] },
  { nombre: 'Parlantes', q: 'parlante', imagen: parlantes, categorias: ['Tecnología', 'Entretenimiento'] },
  { nombre: 'Cámaras', q: 'cámara', imagen: camaras, categorias: ['Tecnología', 'Entretenimiento'] },
  { nombre: 'Lámparas', q: 'lámpara', imagen: lamparas, categorias: ['Hogar y Muebles'] },
  { nombre: 'Difusores', q: 'difusor', imagen: difusores, categorias: ['Salud y Belleza', 'Hogar y Muebles'] },
  { nombre: 'Libretas', q: 'libreta', imagen: libretas, categorias: ['Otras Categorías'] },
  { nombre: 'Termos', q: 'termo', imagen: termos, categorias: ['Electrodomésticos', 'Deportes y Fitness'] },
  { nombre: 'Relojes', q: 'reloj', imagen: relojes, categorias: ['Mujer', 'Ofertas del Mes'] },
  { nombre: 'Tenis', q: 'tenis', imagen: tenis, categorias: ['Hombre', 'Deportes y Fitness'] },
  { nombre: 'Bolsos', q: 'bolso', imagen: bolsos, categorias: ['Mujer', 'Tecnología'] },
]

export const subcategoriasDe = (c: Category) => subcategorias.filter((s) => s.categorias.includes(c))
export const hrefSubcategoria = (s: Subcategoria) => searchHref(s.q)
/** Lleva al listado de la categoría (o a su primera subcategoría si existe); nunca falla con categorías nuevas. */
export const hrefCategoria = (u: (typeof universes)[number]) => {
  if (categorias.includes(u)) return searchHref('', u.category)
  const primera = subcategoriasDe(u.category)[0]
  return primera ? hrefSubcategoria(primera) : searchHref('', u.category)
}

/** Ids de `allProducts`, sin repetir, en el orden en que se muestran. */
export const sugeridos = [
  'studio', 'termo', 'reloj', 'camara', 'lampara', 'tenis', 'parlante', 'difusor',
  'libreta', 'mirrorless', 'parlanteAtelier', 'dialTermo', 'bolsoCompacto', 'kitCreador', 'sd64', 'camaraDV',
]

export const temporada = {
  etiqueta: 'Navidad',
  titulo: 'Regalos que sí van a usar',
  texto: 'Ideas para cada persona de tu lista, con despacho de Inter Rapidísimo.',
  accion: { texto: 'Ver ideas de regalo', href: '#feed' },
  /** Productos que acompañan el banner (ids de `allProducts`). */
  productos: ['reloj', 'difusor', 'termo'],
}

/** Tiendas del home y los tres productos con los que se presenta cada una. `tienda` es su clave en data/ficha/productos.ts. */
export const tiendasHome: { tienda: string; productos: string[] }[] = [
  { tienda: 'tecnoFoto', productos: ['mirrorless', 'kitCreador', 'bolsoDV'] },
  { tienda: 'homieStudio', productos: ['lampara', 'dialTermo', 'difusor'] },
  { tienda: 'sonidoAndino', productos: ['camara', 'studio', 'parlante'] },
  { tienda: 'casaNomada', productos: ['libreta', 'tenis', 'termo'] },
]
