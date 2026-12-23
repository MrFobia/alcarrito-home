import type { DatosCompra } from '../compra'
import { allProducts } from '../../catalog'

/** Datos de relleno (por validar) de la sección 01 para los productos que no son la cámara DV HD. */

const ruta = (grupo: string, id: string, sufijo: 'uso' | 'oscura') =>
  new URL(`../../../assets/ficha/relleno/${grupo}/${id}-${sufijo}.jpg`, import.meta.url).href

/** Galería de 3 fotos: la del catálogo, la de uso y la oscura. `fotos` indica de qué producto se toman las dos nuevas. */
const galeria = (id: string, grupo: string, fotos = id) => {
  const fs = [allProducts[id]!.image, ruta(grupo, fotos, 'uso'), ruta(grupo, fotos, 'oscura')]
  return fs.map((f) => ({ thumb: f, foto: f }))
}

const OFERTA = 'Oferta hasta el 31 dic · IVA incluido'
const GRATIS = 'Envío gratis con Inter Rapidísimo'
const PAGO = 'Envío con Inter Rapidísimo'
const g12 = 'Garantía 12 meses · Devoluciones sin costo 30 días'

export const compraRelleno: Record<string, DatosCompra> = {
  studio: {
    categoria: 'Audio',
    galeria: galeria('studio', 'tecnologia'),
    resenas: 312,
    vendidos: 840,
    datosClave: [
      { valor: '42 dB', etiqueta: 'Cancelación de ruido' },
      { valor: '40 h', etiqueta: 'Batería con ANC' },
      { valor: '248 g', etiqueta: 'Diadema plegable' },
    ],
    colores: [
      { id: 'negro', label: 'Negro' },
      { id: 'plata', label: 'Plata' },
      { id: 'azul', label: 'Azul noche' },
    ],
    stock: 12,
    sobre: {
      titulo: 'Sobre los audífonos',
      texto:
        'Apaga el ruido de la oficina o del bus y concéntrate en tu música, tus llamadas o tu trabajo. La batería te dura toda la semana y se pliegan en su estuche para llevarlos a cualquier parte.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  parlante: {
    categoria: 'Audio',
    galeria: galeria('parlante', 'tecnologia'),
    resenas: 204,
    vendidos: 560,
    datosClave: [
      { valor: '10 W', etiqueta: 'Sonido estéreo' },
      { valor: '12 h', etiqueta: 'De autonomía' },
      { valor: 'IPX5', etiqueta: 'Resiste salpicaduras' },
    ],
    colores: [
      { id: 'naranja', label: 'Naranja' },
      { id: 'negro', label: 'Negro' },
      { id: 'arena', label: 'Arena' },
    ],
    stock: 15,
    sobre: {
      titulo: 'Sobre el parlante',
      texto:
        'Lleva tu música al parque, a la oficina o a la terraza con un parlante que cabe en la mochila. Conecta tu celular por Bluetooth y úsalo también para contestar llamadas con manos libres.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  parlanteAtelier: {
    categoria: 'Audio',
    galeria: galeria('parlanteAtelier', 'tecnologia'),
    resenas: 96,
    vendidos: 210,
    datosClave: [
      { valor: '30 W', etiqueta: 'Potencia RMS' },
      { valor: '360°', etiqueta: 'Sonido envolvente' },
      { valor: '4 en red', etiqueta: 'Enlaza parlantes' },
    ],
    colores: [
      { id: 'grafito', label: 'Negro grafito' },
      { id: 'arena', label: 'Arena' },
    ],
    stock: 9,
    sobre: {
      titulo: 'Sobre el parlante',
      texto:
        'Llena la sala con un sonido que se escucha igual desde cualquier rincón. Enlaza hasta 4 parlantes y lleva la música a toda la casa desde tu celular.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el miércoles 10 de dic. a Bogotá' },
    politicas: g12,
  },
  camara: {
    crumb: 'Cámara Instant',
    categoria: 'Tecnología',
    galeria: galeria('camara', 'tecnologia'),
    resenas: 148,
    vendidos: 320,
    datosClave: [
      { valor: '90 s', etiqueta: 'Revelado instantáneo' },
      { valor: '62 × 46 mm', etiqueta: 'Tamaño de la foto' },
      { valor: '307 g', etiqueta: 'Con 2 pilas AA' },
    ],
    kitLabel: 'Kit',
    kits: [
      { id: 'solo', label: 'Solo la cámara', price: 389000 },
      { id: 'pelicula', label: 'Con 20 películas', price: 469000 },
    ],
    colores: [
      { id: 'blanco', label: 'Blanco' },
      { id: 'negro', label: 'Negro' },
      { id: 'menta', label: 'Menta' },
    ],
    stock: 7,
    sobre: {
      titulo: 'Sobre la cámara',
      texto:
        'Toma la foto y mira cómo aparece en tus manos en un minuto y medio. Llévala a tus planes y regala el recuerdo impreso al momento.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  mirrorless: {
    crumb: 'Cámara Mirrorless SL24 Pro',
    categoria: 'Tecnología',
    galeria: galeria('mirrorless', 'tecnologia'),
    resenas: 87,
    vendidos: 140,
    datosClave: [
      { valor: '24 MP', etiqueta: 'Sensor APS-C' },
      { valor: '4K 30p', etiqueta: 'Video con 5 ejes' },
      { valor: '410 g', etiqueta: 'Solo el cuerpo' },
    ],
    kitLabel: 'Kit',
    kits: [
      { id: 'cuerpo', label: 'Solo el cuerpo', price: 1499000 },
      { id: 'lente', label: 'Con lente 18-55 mm', price: 1749000 },
    ],
    colores: [
      { id: 'negro', label: 'Negro' },
      { id: 'plateado', label: 'Plateado' },
    ],
    stock: 5,
    sobre: {
      titulo: 'Sobre la cámara',
      texto:
        'Cambia de lente según lo que vayas a fotografiar, desde retratos hasta paisajes. La estabilización de 5 ejes mantiene tus videos firmes aunque grabes en movimiento.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el miércoles 10 de dic. a Bogotá' },
    politicas: g12,
  },
  kitCreador: {
    crumb: 'Kit Creador Completo DV HD',
    categoria: 'Tecnología',
    galeria: galeria('kitCreador', 'tecnologia'),
    resenas: 164,
    vendidos: 270,
    datosClave: [
      { valor: '24 MP', etiqueta: 'Foto y video HD' },
      { valor: '3 piezas', etiqueta: 'Cámara, trípode, micro' },
      { valor: '1,1 kg', etiqueta: 'Con bolsa de viaje' },
    ],
    kitLabel: 'Memoria',
    kits: [
      { id: 'sd64', label: 'SD 64 GB', price: 1389000 },
      { id: 'sd128', label: 'SD 128 GB', price: 1439000 },
    ],
    colores: [
      { id: 'negro', label: 'Negro' },
      { id: 'plateado', label: 'Plateado' },
    ],
    stock: 6,
    sobre: {
      titulo: 'Sobre el kit',
      texto:
        'Empieza a grabar desde el primer día con todo lo que necesitas en una sola caja. Apoya la cámara en el trípode, conecta el micrófono y crea videos con buen audio.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  libreta: {
    crumb: 'Libreta Studio A5',
    categoria: 'Escritorio',
    galeria: galeria('libreta', 'hogar'),
    resenas: 176,
    vendidos: 610,
    datosClave: [
      { valor: 'A5', etiqueta: '14,8 × 21 cm' },
      { valor: '192 hojas', etiqueta: 'Papel marfil 120 g' },
      { valor: '420 g', etiqueta: 'Tapa dura en tela' },
    ],
    kitLabel: 'Interior',
    kits: [
      { id: 'punteado', label: 'Punteado' },
      { id: 'rayado', label: 'Rayado' },
      { id: 'liso', label: 'Liso' },
    ],
    colores: [
      { id: 'olivo', label: 'Verde olivo' },
      { id: 'negro', label: 'Negro' },
      { id: 'crema', label: 'Crema' },
    ],
    stock: 22,
    sobre: {
      titulo: 'Sobre la libreta',
      texto:
        'Anota ideas, listas y bocetos en un papel que no traspasa la tinta. La banda elástica la mantiene cerrada en la mochila y la cinta marca la página donde quedaste.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  termo: {
    crumb: 'Termo Térmico Pro',
    categoria: 'Viaje',
    galeria: galeria('termo', 'hogar'),
    resenas: 243,
    vendidos: 720,
    datosClave: [
      { valor: '24 h', etiqueta: 'Mantiene el frío' },
      { valor: '12 h', etiqueta: 'Mantiene el calor' },
      { valor: '460 g', etiqueta: 'Acero inoxidable' },
    ],
    kitLabel: 'Capacidad',
    kits: [
      { id: '750', label: '750 ml', price: 109000 },
      { id: '1l', label: '1 L', price: 129000 },
    ],
    colores: [
      { id: 'verde', label: 'Verde' },
      { id: 'negro', label: 'Negro' },
      { id: 'arena', label: 'Arena' },
    ],
    stock: 18,
    sobre: {
      titulo: 'Sobre el termo',
      texto:
        'Lleva tu café caliente a la oficina o tu agua fría a la caminata, sin que cambie la temperatura. La boca ancha facilita agregar hielo y limpiarlo por dentro.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  reloj: {
    crumb: 'Reloj Crono Minimal',
    categoria: 'Moda',
    galeria: galeria('reloj', 'hogar'),
    resenas: 118,
    vendidos: 260,
    datosClave: [
      { valor: '38 mm', etiqueta: 'Caja de acero' },
      { valor: 'Zafiro', etiqueta: 'Cristal antirrayas' },
      { valor: '3 ATM', etiqueta: 'Resiste salpicaduras' },
    ],
    kitLabel: 'Correa',
    kits: [
      { id: 'cafe', label: 'Cuero café' },
      { id: 'negro', label: 'Cuero negro' },
      { id: 'acero', label: 'Malla de acero' },
    ],
    colorLabel: 'Esfera',
    colores: [
      { id: 'marfil', label: 'Blanco marfil' },
      { id: 'negra', label: 'Negra' },
    ],
    stock: 11,
    sobre: {
      titulo: 'Sobre el reloj',
      texto:
        'Un reloj sencillo que combina con tu ropa de oficina y con la de fin de semana. Su cristal de zafiro resiste los rayones del día a día.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el miércoles 10 de dic. a Bogotá' },
    politicas: g12,
  },
  tenis: {
    crumb: 'Tenis Minimal Piel',
    categoria: 'Moda',
    galeria: galeria('tenis', 'hogar'),
    resenas: 189,
    vendidos: 430,
    datosClave: [
      { valor: 'Cuero', etiqueta: 'Piel natural' },
      { valor: 'Caucho', etiqueta: 'Suela vulcanizada' },
      { valor: '380 g', etiqueta: 'Peso por par' },
    ],
    kitLabel: 'Talla',
    kits: [
      { id: '38', label: '38' },
      { id: '39', label: '39' },
      { id: '40', label: '40' },
      { id: '41', label: '41' },
      { id: '42', label: '42' },
    ],
    colores: [
      { id: 'hueso', label: 'Hueso y caramelo' },
      { id: 'negro', label: 'Negro' },
    ],
    stock: 14,
    sobre: {
      titulo: 'Sobre los tenis',
      texto:
        'Un par limpio y cómodo para caminar la ciudad todos los días. El cuero se ajusta a tu pie con el uso y la plantilla acolchada cuida tus pasos.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el miércoles 10 de dic. a Bogotá' },
    politicas: g12,
  },
  lampara: {
    crumb: 'Lámpara Nogal Cilíndrica',
    categoria: 'Hogar',
    galeria: galeria('lampara', 'hogar'),
    resenas: 73,
    vendidos: 150,
    datosClave: [
      { valor: '2700 K', etiqueta: 'Luz cálida LED' },
      { valor: '3 niveles', etiqueta: 'Intensidad regulable' },
      { valor: '32 cm', etiqueta: 'Altura' },
    ],
    colores: [
      { id: 'nogal', label: 'Nogal' },
      { id: 'roble', label: 'Roble claro' },
    ],
    stock: 8,
    sobre: {
      titulo: 'Sobre la lámpara',
      texto:
        'Crea una luz cálida para leer o trabajar de noche sin cansar la vista. Toca la base para cambiar la intensidad según el momento.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  dialTermo: {
    crumb: 'Dial Rotary + Termo',
    categoria: 'Escritorio',
    galeria: galeria('dialTermo', 'hogar'),
    resenas: 58,
    vendidos: 120,
    datosClave: [
      { valor: '4 sem.', etiqueta: 'Batería del dial' },
      { valor: '500 ml', etiqueta: 'Termo de acero' },
      { valor: '540 g', etiqueta: 'Peso del set' },
    ],
    colores: [
      { id: 'negro', label: 'Negro mate' },
      { id: 'grafito', label: 'Grafito' },
    ],
    stock: 10,
    sobre: {
      titulo: 'Sobre el set',
      texto:
        'Controla el volumen, el brillo y el desplazamiento con un solo giro, sin soltar el teclado. El termo de acero mantiene tu bebida a la temperatura justa durante la jornada.',
    },
    envio: { titulo: GRATIS, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  difusor: {
    crumb: 'Difusor Ámbar Studio',
    categoria: 'Hogar',
    galeria: galeria('difusor', 'hogar'),
    resenas: 134,
    vendidos: 390,
    oferta: OFERTA,
    datosClave: [
      { valor: '3 meses', etiqueta: 'Duración del aroma' },
      { valor: '100 ml', etiqueta: 'Aceites esenciales' },
      { valor: '7 varillas', etiqueta: 'De ratán negro' },
    ],
    kitLabel: 'Aroma',
    kits: [
      { id: 'ambar', label: 'Ámbar y madera' },
      { id: 'citrico', label: 'Cítrico' },
      { id: 'lavanda', label: 'Lavanda' },
    ],
    stock: 16,
    sobre: {
      titulo: 'Sobre el difusor',
      texto:
        'Perfuma tu sala o tu estudio sin velas ni cables. Las varillas liberan el aroma poco a poco y el frasco se ve bien en cualquier repisa.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  sd64: {
    crumb: 'Tarjeta SD 64 GB',
    categoria: 'Accesorios de cámara',
    galeria: galeria('sd64', 'accesorios'),
    resenas: 402,
    vendidos: 1250,
    datosClave: [
      { valor: '64 GB', etiqueta: 'Formato SDXC' },
      { valor: 'Clase 10', etiqueta: 'Video Full HD' },
      { valor: '80 MB/s', etiqueta: 'Lectura máxima' },
    ],
    kitLabel: 'Capacidad',
    kits: [
      { id: '32', label: '32 GB', price: 34900 },
      { id: '64', label: '64 GB', price: 49900 },
      { id: '128', label: '128 GB', price: 79900 },
    ],
    stock: 25,
    sobre: {
      titulo: 'Sobre la tarjeta',
      texto:
        'Guarda cientos de fotos y horas de video Full HD en una tarjeta que resiste agua y golpes. Sirve en la mayoría de cámaras SD y SDXC.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  sdUhs: {
    crumb: 'Tarjeta SD UHS-I 64 GB',
    categoria: 'Accesorios de cámara',
    galeria: galeria('sdUhs', 'accesorios', 'sd64'),
    resenas: 226,
    vendidos: 680,
    datosClave: [
      { valor: 'U3 · V30', etiqueta: 'Video 4K Ultra HD' },
      { valor: '95 MB/s', etiqueta: 'Lectura máxima' },
      { valor: '60 MB/s', etiqueta: 'Escritura máxima' },
    ],
    kitLabel: 'Capacidad',
    kits: [
      { id: '64', label: '64 GB', price: 49900 },
      { id: '128', label: '128 GB', price: 84900 },
      { id: '256', label: '256 GB', price: 149900 },
    ],
    stock: 20,
    sobre: {
      titulo: 'Sobre la tarjeta',
      texto:
        'Graba video 4K sin saltos gracias a su velocidad de escritura sostenida. Descarga tus archivos rápido al computador y vuelve a disparar.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  bolsoDV: {
    crumb: 'Bolso DV HD',
    categoria: 'Accesorios de cámara',
    galeria: galeria('bolsoDV', 'accesorios'),
    resenas: 91,
    vendidos: 230,
    datosClave: [
      { valor: '10 mm', etiqueta: 'Espuma acolchada' },
      { valor: '680 g', etiqueta: 'Nailon repelente' },
      { valor: '3 bolsillos', etiqueta: 'Frontal y laterales' },
    ],
    colores: [
      { id: 'carbon', label: 'Gris carbón' },
      { id: 'negro', label: 'Negro' },
      { id: 'militar', label: 'Verde militar' },
    ],
    stock: 13,
    sobre: {
      titulo: 'Sobre el bolso',
      texto:
        'Protege tu cámara en el camino con divisores ajustables que se acomodan a tu equipo. Si llueve, cúbrelo con la funda incluida y sigue caminando.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  bolsoCompacto: {
    crumb: 'Bolso compacto viajero',
    categoria: 'Accesorios de cámara',
    galeria: galeria('bolsoCompacto', 'accesorios', 'bolsoDV'),
    resenas: 64,
    vendidos: 170,
    datosClave: [
      { valor: 'IPX3', etiqueta: 'Resiste al agua' },
      { valor: '540 g', etiqueta: 'Poliéster 600D' },
      { valor: '22 × 12 cm', etiqueta: 'Compacto por fuera' },
    ],
    colores: [
      { id: 'carbon', label: 'Gris carbón' },
      { id: 'negro', label: 'Negro' },
    ],
    stock: 17,
    sobre: {
      titulo: 'Sobre el bolso',
      texto:
        'Cabe tu cámara, un lente y dos accesorios en un bolso que no estorba al viajar. Llévalo en la mano, al hombro o en el cinturón con el pasador.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
  kitBaterias: {
    crumb: 'Kit baterías x2',
    categoria: 'Accesorios de cámara',
    galeria: galeria('kitBaterias', 'accesorios'),
    resenas: 108,
    vendidos: 340,
    datosClave: [
      { valor: '1200 mAh', etiqueta: 'Cada batería' },
      { valor: '500+', etiqueta: 'Ciclos de carga' },
      { valor: 'USB-C', etiqueta: 'Carga en 2 h' },
    ],
    kitLabel: 'Contenido',
    kits: [
      { id: 'x2', label: 'Kit x2', price: 89900 },
      { id: 'x4', label: 'Kit x4', price: 159900 },
    ],
    stock: 19,
    sobre: {
      titulo: 'Sobre las baterías',
      texto:
        'Duplica el tiempo de grabación con una batería de repuesto siempre lista. Cárgalas por USB-C mientras usas la otra.',
    },
    envio: { titulo: PAGO, detalle: 'Llega el martes 9 de dic. a Bogotá' },
    politicas: g12,
  },
}
