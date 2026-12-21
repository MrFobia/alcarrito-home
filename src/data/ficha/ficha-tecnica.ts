import { fichatecnologia } from './relleno/tecnologia'
import { fichahogar } from './relleno/hogar'
import { fichaaccesorios } from './relleno/accesorios'
import lente from '../../assets/ficha/ficha-tecnica/lente.jpg'

export type FilaFicha = [clave: string, valor: string]

export type DatosFichaTecnica = {
  eyebrow: string
  titulo: string
  imagen: string
  alt: string
  /** Etiquetas de cristal sobre la foto: la primera arriba a la izquierda, la segunda abajo a la derecha. */
  etiquetas: [{ label: string; texto: string }, { label: string; texto: string }]
  /** Filas visibles, repartidas en dos columnas. */
  filas: FilaFicha[]
  /** Filas que se despliegan con «Ver ficha técnica completa». Sin ellas, el enlace no aparece. */
  filasExtra?: FilaFicha[]
}

/** Sección 03 · Lente desmontable + ficha técnica sin cajas (Figma 3307:2244). */
export const fichaTecnica: Record<string, DatosFichaTecnica> = {
  ...fichatecnologia,
  ...fichahogar,
  ...fichaaccesorios,
  camaraDV: {
    eyebrow: 'CARACTERÍSTICAS DEL PRODUCTO',
    titulo: 'Especificaciones sin rodeos',
    imagen: lente,
    alt: 'Cámara con su lente gran angular desmontado',
    etiquetas: [
      { label: 'BAYONETA', texto: 'Lente intercambiable' },
      { label: 'SENSOR', texto: '24 MP · Video HD 1080p' },
    ],
    filas: [
      ['Fotos', '24 MP'],
      ['Video', 'HD 1080p con sonido'],
      ['Pantalla', 'Abatible de 3 pulgadas'],
      ['Lente', 'Gran angular desmontable'],
      ['Conexión', 'Wi-Fi y USB-C'],
      ['Batería', 'Recargable · 2 h de grabación'],
      ['Memoria', 'Tarjeta SD hasta 128 GB'],
      ['Peso', '450 g'],
      ['Condición', 'Nuevo · Empaque sellado'],
      ['Garantía', '12 meses con Tecno Foto'],
    ],
    // Datos de relleno por validar: Figma muestra el enlace «Ver ficha técnica completa» pero no trae estas filas.
    filasExtra: [
      ['Sensor', 'CMOS de 1/2,3 pulgadas'],
      ['Estabilización', 'Electrónica en video'],
      ['Micrófono', 'Estéreo integrado'],
      ['Dimensiones', '12,4 × 8,1 × 6,3 cm'],
      ['En la caja', 'Cámara, lente, batería y cable USB-C'],
      ['Compatibilidad', 'App para iOS y Android'],
    ],
  },
}
