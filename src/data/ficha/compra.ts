/**
 * Datos de la sección 01 (Hero de producto y compra abierta, Figma 3307:280) por id de producto.
 * `camaraDV` lleva el contenido de Figma tal cual. Los productos sin entrada derivan precio, `oldPrice`, calificación y
 * `meta` del `Product`; los bloques que dependen de estos datos (galería, kit, color, datos clave, «Sobre…») no se pintan.
 */
import { llegaEn } from './entrega'
import { compraRelleno } from './relleno/compra'
const asset = (name: string) => new URL(`../../assets/ficha/compra/${name}`, import.meta.url).href
const foto = (id: string) => new URL(`../../assets/ficha/productos/${id}.jpg`, import.meta.url).href

export type OpcionCompra = { id: string; label: string; price?: number }

export type DatosCompra = {
  /** Texto del último nivel del breadcrumb (si no, el nombre corto o el nombre). */
  crumb?: string
  /** Categoría del breadcrumb (si no, la del producto). */
  categoria?: string
  /** Miniaturas del riel y foto grande de cada una; la primera es la del producto. */
  galeria?: { thumb: string; foto: string }[]
  /** Avatar del dock (si no, la foto del producto). */
  avatar?: string
  resenas?: number
  vendidos?: number
  /** Nota bajo el precio (si no, solo «IVA incluido»). */
  oferta?: string
  datosClave?: { valor: string; etiqueta: string }[]
  /** Primera fila de variantes (por defecto «Kit»). Sin `price`, el chip muestra solo el nombre y el precio no cambia. */
  kitLabel?: string
  kits?: OpcionCompra[]
  /** Segunda fila de variantes (por defecto «Color»). */
  colorLabel?: string
  colores?: OpcionCompra[]
  stock?: number
  sobre?: { titulo: string; texto: string }
  envio?: { titulo: string; detalle: string }
  /** Línea de políticas de la tienda (garantía y devoluciones). */
  politicas?: string
}

export const compra: Record<string, DatosCompra> = {
  ...compraRelleno,
  camaraDV: {
    crumb: 'Cámara digital DV HD',
    categoria: 'Tecnología',
    galeria: [
      { thumb: asset('thumb1.png'), foto: foto('camaraDV') },
      { thumb: asset('thumb2.jpg'), foto: asset('thumb2.jpg') },
      { thumb: asset('thumb3.jpg'), foto: asset('thumb3.jpg') },
      { thumb: asset('thumb4.jpg'), foto: asset('thumb4.jpg') },
      { thumb: asset('thumb5.jpg'), foto: asset('thumb5.jpg') },
    ],
    avatar: asset('thumb2.jpg'),
    resenas: 128,
    vendidos: 350,
    oferta: 'Oferta hasta el 31 dic · IVA incluido',
    datosClave: [
      { valor: '24 MP', etiqueta: 'Sensor alta nitidez' },
      { valor: 'Abatible 3"', etiqueta: 'Giro 180° vlogging' },
      { valor: '450 g', etiqueta: 'Wi-Fi & USB-C' },
    ],
    kits: [
      { id: 'lente', label: 'Con lente gran angular', price: 1249900 },
      { id: 'lente-sd', label: 'Con lente y SD 64 GB', price: 1329900 },
    ],
    colores: [
      { id: 'negro', label: 'Negro' },
      { id: 'plateado', label: 'Plateado' },
    ],
    stock: 8,
    sobre: {
      titulo: 'Sobre la cámara',
      texto:
        'Graba y toma fotos con una cámara pensada para crear contenido. La pantalla abatible gira hacia ti, así ves el encuadre mientras grabas clases, reseñas o videos para tus redes.',
    },
    envio: { titulo: 'Envío gratis con Inter Rapidísimo', detalle: llegaEn(2) },
  },
}

/** Envío, medios de pago y políticas: son de la tienda, así que van en todos los productos (texto neutro). */
export const envioNeutro = { titulo: 'Envío con Inter Rapidísimo', detalle: 'Cambia la ciudad para ver cuándo llega' }
export const pagos = {
  detalle: 'Pago en Casa o tarjeta débito / crédito',
  logos: [
    { nombre: 'Visa', src: asset('visa.svg'), w: 32, h: 10.39 },
    { nombre: 'Mastercard', src: asset('mastercard.svg'), w: 29.126, h: 18 },
    { nombre: 'Bre-B', src: asset('breb.png'), w: 34, h: 12 },
  ],
}
export const politicas = { camara: 'Garantía 12 meses · Devoluciones sin costo 30 días', neutro: 'Consulta la garantía y las devoluciones de la tienda' }
