import { conocetecnologia } from './relleno/tecnologia'
import { conocehogar } from './relleno/hogar'
import { conoceaccesorios } from './relleno/accesorios'
import capitulo1 from '../../assets/ficha/conoce/capitulo-01.jpg'
import capitulo2 from '../../assets/ficha/conoce/capitulo-02.jpg'
import capitulo3 from '../../assets/ficha/conoce/capitulo-03.jpg'
import capitulo4 from '../../assets/ficha/conoce/capitulo-04.jpg'

export type CapituloConoce = {
  id: string
  titulo: string
  /** Texto del enlace del capítulo activo. */
  demo: string
  imagen: string
  alt: string
  /** Info Glass del showcase: etiqueta en mayúsculas y línea principal. */
  etiqueta: string
  texto: string
}

export type DatosConoce = {
  eyebrow: string
  capitulos: CapituloConoce[]
}

/**
 * Sección 02 · Conoce el producto (Figma 3307:2096). Figma solo trae la foto y las etiquetas del capítulo 01; las fotos
 * (tomadas de la galería de la sección 01), las etiquetas y las duraciones de los capítulos 02 a 04 son contenido por validar.
 */
export const conoce: Record<string, DatosConoce> = {
  ...conocetecnologia,
  ...conocehogar,
  ...conoceaccesorios,
  camaraDV: {
    eyebrow: 'EXPERIENCIA EN USO · DETALLES DEL PRODUCTO',
    capitulos: [
      {
        id: 'grabate',
        titulo: 'Grábate sin ayuda',
        demo: 'Ver demo en vivo · 0:24',
        imagen: capitulo1,
        alt: 'Mujer grabándose con la cámara sobre un trípode en una mesa al aire libre',
        etiqueta: 'MODO VIVO · PANTALLA ABATIBLE 180°',
        texto: 'Encuadre en exteriores · 00:24',
      },
      {
        id: 'escena',
        titulo: 'Más escena en cada toma',
        demo: 'Ver demo en vivo · 0:18',
        imagen: capitulo2,
        alt: 'Cámara con su lente gran angular desmontado',
        etiqueta: 'GRAN ANGULAR · LENTE DESMONTABLE',
        texto: 'Más campo de visión · 00:18',
      },
      {
        id: 'transferencia',
        titulo: 'Transferencia inmediata Wi-Fi & USB-C',
        demo: 'Ver demo en vivo · 0:31',
        imagen: capitulo3,
        alt: 'Cámara negra de frente sobre fondo oscuro',
        etiqueta: 'CONEXIÓN · WI-FI Y USB-C',
        texto: 'Clips al celular en segundos · 00:31',
      },
      {
        id: 'bateria',
        titulo: 'Batería recargable de 2 h continuas',
        demo: 'Ver demo en vivo · 0:15',
        imagen: capitulo4,
        alt: 'Accesorios de la cámara: baterías, tarjetas y cables',
        etiqueta: 'AUTONOMÍA · 2 H DE GRABACIÓN',
        texto: 'Batería recargable por USB-C · 00:15',
      },
    ],
  },
}
