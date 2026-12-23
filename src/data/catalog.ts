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
import uniViaje from '../assets/img/uni-viaje.jpg'
import mensajero from '../assets/img/store-mensajero.png'
import huila from '../assets/img/store-huila.png'
import kanas from '../assets/img/store-kanas.png'
import sonido from '../assets/img/store-sonido.png'
import lampara from '../assets/escena/lampara.jpg'
import parlanteAtelier from '../assets/escena/parlante-atelier.jpg'
import dialTermo from '../assets/escena/dial-termo.jpg'
import { productosFicha } from './ficha/productos'

export type Category = 'Audio' | 'Setup' | 'Café' | 'Urbano' | 'Viaje'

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
  termo: { id: 'termo', name: 'Termo Térmico Pro 1L', price: 129000, image: termo, meta: 'Acero inoxidable · Envío 24 h', rating: 4.9, category: 'Viaje' },
  parlante: { id: 'parlante', name: 'Parlante Pocket', price: 185000, image: parlante, meta: 'Bluetooth 5.3 · Envío 24 h', rating: 4.7, category: 'Audio' },
  libreta: { id: 'libreta', name: 'Libreta Studio A5', price: 54000, image: libreta, meta: 'Papel 120 g · Envío 24 h', rating: 4.8, category: 'Setup' },
  camara: { id: 'camara', name: 'Cámara Instant', price: 389000, image: camara, meta: 'Revelado instantáneo · Envío 24 h', rating: 4.6, category: 'Viaje' },
  tenis: { id: 'tenis', name: 'Tenis Minimal Piel', price: 319000, image: tenis, meta: 'Cuero natural · Envío 24 h', rating: 4.8, category: 'Urbano' },
  reloj: { id: 'reloj', name: 'Reloj Crono Minimal', price: 249000, image: reloj, meta: 'Cristal zafiro · Envío 24 h', rating: 4.9, category: 'Urbano' },
  difusor: { id: 'difusor', name: 'Difusor Ámbar Studio', price: 98000, oldPrice: 115000, image: difusor, meta: 'Aceites esenciales · Envío 24 h', rating: 4.7, category: 'Setup' },
  studio: { id: 'studio', name: 'Studio ANC Pro', price: 489000, image: studio, meta: 'ANC 42 dB · Envío 24 h', rating: 4.9, category: 'Audio' },
  // Piezas de la escena comprable (Figma 3460:12030); las fotos son recortes de la escena.
  lampara: { id: 'lampara', name: 'Lámpara Nogal Cilíndrica', price: 245000, image: lampara, meta: 'Madera de nogal · Envío 24 h', rating: 4.9, category: 'Setup' },
  parlanteAtelier: { id: 'parlanteAtelier', name: 'Parlante Atelier', price: 185000, image: parlanteAtelier, meta: 'Bluetooth · Envío 24 h', rating: 4.8, category: 'Audio' },
  dialTermo: { id: 'dialTermo', name: 'Dial Rotary + Termo', price: 169000, image: dialTermo, meta: 'Acero inoxidable · Envío 24 h', rating: 4.7, category: 'Setup' },
}

/** Todos los productos con ficha: los del home y los de la ficha de Figma (cámara DV HD y accesorios). */
export const allProducts: Record<string, Product> = { ...products, ...productosFicha }

/** Identifica una línea del carrito: el mismo producto en dos variantes son dos líneas. */
export const lineKey = (p: Product) => (p.variant ? `${p.id}|${p.variant}` : p.id)

export const searchable = Object.values(allProducts)
export const findProduct = (id: string): Product | undefined => allProducts[id]

export const universes = [
  { name: 'Audio Studio', count: 84, image: uniAudio, category: 'Audio' as Category },
  { name: 'Setup & Luz', count: 62, image: uniSetup, category: 'Setup' as Category },
  { name: 'Ritual Café', count: 48, image: uniCafe, category: 'Café' as Category },
  { name: 'Estilo Urbano', count: 110, image: uniUrbano, category: 'Urbano' as Category },
  { name: 'Objetos & Viaje', count: 75, image: uniViaje, category: 'Viaje' as Category },
]

export const stores = [
  { name: 'El Mensajero de Papel', sub: 'Libros y regalos · Bogotá', avatar: mensajero },
  { name: 'Altos del Huila', sub: 'Café de origen · Pitalito', avatar: huila },
  { name: 'Kanas Wayuu', sub: 'Artesanías · Riohacha', avatar: kanas },
  { name: 'Sonido Andino', sub: 'Tecnología · Medellín', avatar: sonido },
]

export const formatCOP = (n: number) => '$ ' + n.toLocaleString('es-CO').replace(/,/g, '.')
