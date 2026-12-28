import termo from '../assets/img/termo.jpg'
import parlante from '../assets/img/parlante.jpg'
import libreta from '../assets/img/libreta.jpg'
import camara from '../assets/img/camara.jpg'
import tenis from '../assets/img/tenis.jpg'
import reloj from '../assets/img/reloj.jpg'
import difusor from '../assets/img/difusor.jpg'
import studio from '../assets/img/studio-anc.jpg'
import uniAudio from '../assets/img/uni-audio.jpg'
import uniSetup from '../assets/img/uni-setup.jpg'
import uniCafe from '../assets/img/uni-cafe.jpg'
import uniUrbano from '../assets/img/uni-urbano.jpg'
import catOfertas from '../assets/img/cat-ofertas.jpg'
import catMujer from '../assets/img/cat-mujer.jpg'
import catBebesNinos from '../assets/img/cat-bebes-ninos.jpg'
import catSaludBelleza from '../assets/img/cat-salud-belleza.jpg'
import catMascotas from '../assets/img/cat-mascotas.jpg'
import catDeportesFitness from '../assets/img/cat-deportes-fitness.jpg'
import catAutomotriz from '../assets/img/cat-automotriz.jpg'
import catEntretenimiento from '../assets/img/cat-entretenimiento.jpg'
import catFerreteria from '../assets/img/cat-ferreteria.jpg'
import catOtras from '../assets/img/cat-otras.jpg'
import catMayores18 from '../assets/img/cat-mayores18.jpg'
import lampara from '../assets/escena/lampara.jpg'
import parlanteAtelier from '../assets/escena/parlante-atelier.jpg'
import dialTermo from '../assets/escena/dial-termo.jpg'
import { productosFicha } from './ficha/productos'

export type Category =
  | 'Ofertas del Mes'
  | 'Tecnología'
  | 'Electrodomésticos'
  | 'Hogar y Muebles'
  | 'Mujer'
  | 'Hombre'
  | 'Bebés y Niños'
  | 'Salud y Belleza'
  | 'Mascotas'
  | 'Deportes y Fitness'
  | 'Automotriz'
  | 'Entretenimiento'
  | 'Ferretería y Herramientas'
  | 'Otras Categorías'
  | '+18'

export type Product = {
  id: string
  name: string
  price: number
  oldPrice?: number
  image: string
  meta: string
  /** Variante elegida en la ficha («1 L · Verde»); solo en las líneas del carrito. */
  variant?: string
  rating: number
  category: Category
}

export const products: Record<string, Product> = {
  termo: { id: 'termo', name: 'Termo Térmico Pro 1L', price: 129000, image: termo, meta: 'Acero inoxidable · Envío 24 h', rating: 4.9, category: 'Deportes y Fitness' },
  parlante: { id: 'parlante', name: 'Parlante Pocket', price: 185000, image: parlante, meta: 'Bluetooth 5.3 · Envío 24 h', rating: 4.7, category: 'Tecnología' },
  libreta: { id: 'libreta', name: 'Libreta Studio A5', price: 54000, image: libreta, meta: 'Papel 120 g · Envío 24 h', rating: 4.8, category: 'Otras Categorías' },
  camara: { id: 'camara', name: 'Cámara Instant', price: 389000, image: camara, meta: 'Revelado instantáneo · Envío 24 h', rating: 4.6, category: 'Entretenimiento' },
  tenis: { id: 'tenis', name: 'Tenis Minimal Piel', price: 319000, image: tenis, meta: 'Cuero natural · Envío 24 h', rating: 4.8, category: 'Hombre' },
  reloj: { id: 'reloj', name: 'Reloj Crono Minimal', price: 249000, image: reloj, meta: 'Cristal zafiro · Envío 24 h', rating: 4.9, category: 'Mujer' },
  difusor: { id: 'difusor', name: 'Difusor Ámbar Studio', price: 98000, oldPrice: 115000, image: difusor, meta: 'Aceites esenciales · Envío 24 h', rating: 4.7, category: 'Salud y Belleza' },
  studio: { id: 'studio', name: 'Studio ANC Pro', price: 489000, oldPrice: 549000, image: studio, meta: 'ANC 42 dB · Envío 24 h', rating: 4.9, category: 'Ofertas del Mes' },
  // Piezas de la escena comprable (Figma 3460:12030); las fotos son recortes de la escena.
  lampara: { id: 'lampara', name: 'Lámpara Nogal Cilíndrica', price: 245000, image: lampara, meta: 'Madera de nogal · Envío 24 h', rating: 4.9, category: 'Hogar y Muebles' },
  parlanteAtelier: { id: 'parlanteAtelier', name: 'Parlante Atelier', price: 185000, image: parlanteAtelier, meta: 'Bluetooth · Envío 24 h', rating: 4.8, category: 'Tecnología' },
  dialTermo: { id: 'dialTermo', name: 'Dial Rotary + Termo', price: 169000, image: dialTermo, meta: 'Acero inoxidable · Envío 24 h', rating: 4.7, category: 'Electrodomésticos' },
}

/** Todos los productos con ficha: los del home y los de la ficha de Figma (cámara DV HD y accesorios). */
export const allProducts: Record<string, Product> = { ...products, ...productosFicha }

/** Identifica una línea del carrito: el mismo producto en dos variantes son dos líneas. */
export const lineKey = (p: Product) => (p.variant ? `${p.id}|${p.variant}` : p.id)

export const searchable = Object.values(allProducts)
export const findProduct = (id: string): Product | undefined => allProducts[id]

export const universes: { name: Category; count: number; image: string; category: Category }[] = [
  { name: 'Ofertas del Mes', count: 96, image: catOfertas, category: 'Ofertas del Mes' },
  { name: 'Tecnología', count: 148, image: uniAudio, category: 'Tecnología' },
  { name: 'Electrodomésticos', count: 82, image: uniCafe, category: 'Electrodomésticos' },
  { name: 'Hogar y Muebles', count: 124, image: uniSetup, category: 'Hogar y Muebles' },
  { name: 'Mujer', count: 165, image: catMujer, category: 'Mujer' },
  { name: 'Hombre', count: 138, image: uniUrbano, category: 'Hombre' },
  { name: 'Bebés y Niños', count: 74, image: catBebesNinos, category: 'Bebés y Niños' },
  { name: 'Salud y Belleza', count: 112, image: catSaludBelleza, category: 'Salud y Belleza' },
  { name: 'Mascotas', count: 68, image: catMascotas, category: 'Mascotas' },
  { name: 'Deportes y Fitness', count: 94, image: catDeportesFitness, category: 'Deportes y Fitness' },
  { name: 'Automotriz', count: 57, image: catAutomotriz, category: 'Automotriz' },
  { name: 'Entretenimiento', count: 89, image: catEntretenimiento, category: 'Entretenimiento' },
  { name: 'Ferretería y Herramientas', count: 63, image: catFerreteria, category: 'Ferretería y Herramientas' },
  { name: 'Otras Categorías', count: 52, image: catOtras, category: 'Otras Categorías' },
  { name: '+18', count: 36, image: catMayores18, category: '+18' },
]

export const formatCOP = (n: number) => '$ ' + n.toLocaleString('es-CO').replace(/,/g, '.')
