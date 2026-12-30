import type { Product } from '../catalog'
import { compra } from './compra'

export type Resena = {
  nombre: string
  fecha: string
  /** De 1 a 5, en estrellas completas. */
  estrellas: number
  texto: string
  /** Lo que compró: la variante o, si es otro producto, su nombre. */
  compro: string
  /** Solo si lo que compró es otro producto con ficha. */
  otroId?: string
}

const img = (n: string) => new URL(`../../assets/ficha/resenas/foto-${n}.jpg`, import.meta.url).href

type Fila = [nombre: string, fecha: string, estrellas: number, texto: string, compro: string, extra?: Pick<Resena, 'otroId'>]
const de = (filas: Fila[]): Resena[] =>
  filas.map(([nombre, fecha, estrellas, texto, compro, extra]) => ({ nombre, fecha, estrellas, texto, compro, ...extra }))

/**
 * CONTENIDO DE EJEMPLO: ninguna reseña es de un comprador real. Sirven para ver la sección con datos y se reemplazan por
 * las del servicio antes de abrir la tienda. Lo que dicen del producto sale de su ficha técnica. Las tres primeras de la
 * cámara, el total y el reparto son los del diseño (Figma AlCarrito 2064:178674).
 */
const resenas: Record<string, Resena[]> = {
  camaraDV: de([
    ['Laura Gómez', '28 oct. 2026', 5, 'La uso para grabar mis clases y el sonido se escucha claro. La pantalla abatible ayuda mucho.', 'Con lente gran angular'],
    ['Andrés Rojas', '15 oct. 2026', 5, 'Llegó en dos días a Medellín, bien empacada. El lente gran angular sirve para espacios pequeños.', 'Con lente gran angular'],
    ['Camila Herrera', '2 oct. 2026', 4, 'Buena calidad por el precio. Me habría gustado que trajera tarjeta de memoria.', 'Con lente gran angular'],
    ['Camila Restrepo', '24 sep. 2026', 5, 'La probé grabando en estudio oscuro y la pantalla abatible hace el encuadre súper ágil. La batería me rinde toda la tarde.', 'Con lente gran angular'],
    ['Santiago Mejía', '15 sep. 2026', 5, 'Liviana en el morral y la imagen sale nítida en viajes. Llegó al día siguiente con guía Inter Rapidísimo.', 'Con lente y SD 64 GB'],
    ['Valentina Ortiz', '3 sep. 2026', 5, 'El lente gran angular desmontable da tomas amplias en interiores y pasar clips por Wi-Fi al celular toma segundos.', 'Kit Creador DV HD', { otroId: 'kitCreador' }],
    ['Andrés Gómez', '21 ago. 2026', 5, 'La batería dura más de lo que esperaba y el Kit Creador trae todo lo necesario para grabar desde el primer día.', 'Kit Creador DV HD', { otroId: 'kitCreador' }],
    ['Laura Pardo', '9 ago. 2026', 4, 'Buena imagen en exteriores; con poca luz se nota algo de ruido, pero el video en HD se ve fluido.', 'Con lente gran angular'],
    ['Julián Cárdenas', '28 jul. 2026', 4, 'Cumple para vlogs y viajes. Me hubiera gustado un poco más de duración de la batería en grabación continua.', 'Con lente gran angular'],
  ]),
  studio: de([
    ['Natalia Rincón', '20 dic. 2026', 5, 'En el bus apenas oigo el motor. El modo ambiente me sirve para no perderme los anuncios de la estación.', 'Negro'],
    ['Felipe Arango', '12 dic. 2026', 5, 'Los uso toda la semana en la oficina y los cargo una sola vez. Paso del computador al celular sin desconectar nada.', 'Azul noche'],
    ['Paula Zuluaga', '29 nov. 2026', 5, 'Muy cómodos y el estuche rígido los protege en la maleta.', 'Plata'],
    ['Diego Salcedo', '16 nov. 2026', 4, 'Suenan muy bien. Después de varias horas dan algo de calor en las orejas.', 'Negro'],
  ]),
  parlante: de([
    ['Juan David Peña', '19 dic. 2026', 5, 'Lo llevo colgado en la mochila y suena fuerte para lo pequeño que es.', 'Naranja'],
    ['Mariana Lozano', '8 dic. 2026', 5, 'Se salpicó en un paseo y siguió como si nada. La batería aguantó toda la tarde.', 'Arena'],
    ['Óscar Villamil', '27 nov. 2026', 4, 'Buen sonido en exteriores, aunque los bajos son discretos.', 'Negro'],
    ['Daniela Hoyos', '14 nov. 2026', 5, 'Se conecta al instante y carga rápido por USB-C.', 'Naranja'],
  ]),
  parlanteAtelier: de([
    ['Ricardo Peláez', '17 dic. 2026', 5, 'Llena la sala sin importar dónde te sientes. Además se ve muy bien sobre el mueble.', 'Negro grafito'],
    ['Adriana Castaño', '5 dic. 2026', 5, 'Enlacé dos y el sonido queda parejo entre la sala y el comedor.', 'Arena'],
    ['Mateo Quintero', '22 nov. 2026', 4, 'Excelente sonido. Ten en cuenta que siempre va conectado a la corriente.', 'Negro grafito'],
    ['Sara Benítez', '9 nov. 2026', 5, 'Lo uso por Wi-Fi todos los días y no se corta.', 'Negro grafito'],
  ]),
  camara: de([
    ['Isabela Torres', '21 dic. 2026', 5, 'La llevé a un cumpleaños y todos se fueron con su foto. El espejo para selfies funciona de verdad.', 'Con 20 películas · Lila'],
    ['Tomás Echeverri', '10 dic. 2026', 4, 'Muy fácil de usar. De cerca hay que alejarse un poco para que enfoque.', 'Solo la cámara · Negro'],
    ['Gabriela Murcia', '1 dic. 2026', 5, 'Trae las pilas y la usé apenas llegó. Los colores salen suaves y bonitos.', 'Con 20 películas · Menta'],
    ['Lucía Fandiño', '18 nov. 2026', 4, 'Me encanta, pero conviene pedirla con las películas porque la caja no trae.', 'Solo la cámara · Lila'],
  ]),
  mirrorless: de([
    ['Esteban Correa', '16 dic. 2026', 5, 'La estabilización se nota al grabar caminando. El video 4K sale muy limpio.', 'Con lente 18-55 mm · Negro'],
    ['Carolina Duque', '4 dic. 2026', 5, 'Es mi primera cámara de lente intercambiable y el 18-55 me alcanza para casi todo.', 'Con lente 18-55 mm · Plateado'],
    ['Hernán Pabón', '20 nov. 2026', 4, 'Cuerpo liviano y buen agarre. Para un día largo llevo una batería de repuesto.', 'Solo el cuerpo · Negro'],
    ['Alejandra Vélez', '7 nov. 2026', 5, 'La uso para retratos y el enfoque es preciso.', 'Solo el cuerpo · Negro'],
  ]),
  kitCreador: de([
    ['Manuela Giraldo', '22 dic. 2026', 5, 'Abrí la caja y grabé el mismo día. El micrófono mejora mucho la voz.', 'SD 128 GB · Negro'],
    ['Sebastián Rojas', '13 dic. 2026', 5, 'Todo cabe en la bolsa y las dos baterías me alcanzan para una jornada.', 'SD 64 GB · Negro'],
    ['Juliana Ospina', '30 nov. 2026', 5, 'Doy clases en video y el trípode de mesa es justo lo que necesitaba.', 'SD 64 GB · Plateado'],
    ['Camilo Barrera', '12 nov. 2026', 4, 'Muy completo. El trípode es bajo: para grabar de pie hace falta uno más alto.', 'SD 64 GB · Negro'],
  ]),
  libreta: de([
    ['Verónica Salas', '19 dic. 2026', 5, 'Escribo con pluma y la tinta no pasa al otro lado.', 'Punteado · Verde olivo'],
    ['Nicolás Prieto', '6 dic. 2026', 5, 'La tapa en tela aguanta la mochila y el elástico no se ha aflojado.', 'Rayado · Negro'],
    ['Ángela Moncada', '25 nov. 2026', 4, 'Papel excelente. Con tantas hojas pesa un poco para llevarla a diario.', 'Liso · Crema'],
    ['Joaquín Reyes', '10 nov. 2026', 5, 'La regalé y la empacaron muy bien. El bolsillo interior es práctico.', 'Punteado · Verde olivo'],
  ]),
  termo: de([
    ['Andrea Cifuentes', '23 dic. 2026', 5, 'Salí a caminar temprano y el café seguía caliente al mediodía.', '1 L · Verde'],
    ['Mauricio Galvis', '9 dic. 2026', 5, 'El hielo entra fácil por la boca y no gotea en la maleta.', '750 ml · Negro'],
    ['Liliana Acosta', '28 nov. 2026', 5, 'Buen acabado y fácil de limpiar con cepillo.', '1 L · Arena'],
    ['Fabián Naranjo', '13 nov. 2026', 4, 'Mantiene muy bien el frío. El de 1 L no cabe en el portavasos del carro.', '1 L · Verde'],
  ]),
  reloj: de([
    ['Catalina Uribe', '20 dic. 2026', 5, 'Es delgado y no se engancha con la camisa. Va con todo.', 'Cuero café · Blanco marfil'],
    ['Rodrigo Castellanos', '7 dic. 2026', 5, 'Llevo semanas usándolo a diario y el cristal sigue sin un rayón.', 'Malla de acero · Negra'],
    ['Marcela Pinzón', '26 nov. 2026', 5, 'El tamaño es ideal para una muñeca delgada.', 'Cuero negro · Blanco marfil'],
    ['Iván Berrío', '11 nov. 2026', 4, 'Muy elegante. Con el calor prefiero la malla de acero a la correa de cuero.', 'Malla de acero · Blanco marfil'],
  ]),
  tenis: de([
    ['Sofía Barragán', '21 dic. 2026', 5, 'Pedí mi talla de siempre y me quedaron perfectos. El cuero cede a los pocos días.', '38 · Hueso y caramelo'],
    ['Kevin Mosquera', '10 dic. 2026', 5, 'Cómodos desde el primer día y la suela agarra bien.', '42 · Negro'],
    ['Luisa Fernanda Gil', '24 nov. 2026', 4, 'Son muy bonitos. Los claros se ensucian fácil, pero salen con un paño húmedo.', '38 · Hueso y caramelo'],
    ['Germán Patiño', '8 nov. 2026', 5, 'Los uso para la oficina y para el fin de semana.', '41 · Hueso y caramelo'],
  ]),
  lampara: de([
    ['Beatriz Londoño', '18 dic. 2026', 5, 'La luz entre los listones crea un ambiente muy cálido. En el nivel alto alcanza para leer.', 'Nogal'],
    ['Alberto Nieto', '3 dic. 2026', 5, 'Se nota la calidad de la madera. Cabe bien en la mesa de noche.', 'Nogal'],
    ['Diana Marulanda', '19 nov. 2026', 5, 'Llegó muy bien protegida y se instala en un minuto.', 'Roble claro'],
    ['Jorge Iván Cano', '6 nov. 2026', 4, 'Hermosa. Me habría gustado un cable un poco más largo.', 'Nogal'],
  ]),
  dialTermo: de([
    ['Cristina Bernal', '15 dic. 2026', 5, 'Subo y bajo el volumen sin buscar la tecla. Ya no trabajo sin el dial.', 'Negro mate'],
    ['Pablo Andrade', '2 dic. 2026', 5, 'Se conectó con mi Mac sin problema y la base no se mueve.', 'Grafito'],
    ['Yesenia Mora', '21 nov. 2026', 4, 'Buen conjunto para el escritorio. El termo es pequeño, para una sola persona.', 'Negro mate'],
    ['Samuel Ochoa', '5 nov. 2026', 5, 'La batería del dial dura semanas.', 'Negro mate'],
  ]),
  difusor: de([
    ['Claudia Henao', '22 dic. 2026', 5, 'Se siente al entrar a la sala, pero no cansa. El frasco es precioso.', 'Ámbar y madera'],
    ['Rafael Sandoval', '11 dic. 2026', 5, 'Lo tengo en el estudio y el aroma se mantiene parejo.', 'Cítrico'],
    ['Mónica Triana', '28 nov. 2026', 4, 'Huele delicioso. En un espacio grande se queda corto.', 'Lavanda'],
    ['Elena Cuéllar', '13 nov. 2026', 5, 'Me gustó que solo se compre la recarga y se conserve el frasco.', 'Ámbar y madera'],
  ]),
  sd64: de([
    ['Wilson Cárdenas', '23 dic. 2026', 5, 'La uso en la cámara de video y no ha perdido ni un archivo.', '64 GB'],
    ['Paola Meneses', '9 dic. 2026', 5, 'Me cupo todo un viaje en fotos y videos HD.', '128 GB'],
    ['Edwin Duarte', '27 nov. 2026', 5, 'Buen precio y llegó sellada.', '32 GB'],
    ['Luz Marina Cely', '12 nov. 2026', 4, 'Funciona bien en HD. Para 4K es mejor pedir la UHS-I.', '64 GB'],
  ]),
  sdUhs: de([
    ['Héctor Lara', '20 dic. 2026', 5, 'Grabo en 4K sin cortes.', '128 GB'],
    ['Ximena Porras', '5 dic. 2026', 5, 'La ráfaga ya no se detiene a esperar la tarjeta.', '256 GB'],
    ['Cristian Bedoya', '23 nov. 2026', 4, 'Rápida y confiable. La de 64 GB se llena pronto si grabas en 4K.', '64 GB'],
    ['Tatiana Rueda', '9 nov. 2026', 5, 'La reconoció la cámara y el lector del computador sin problema.', '128 GB'],
  ]),
  bolsoDV: de([
    ['Álvaro Pineda', '17 dic. 2026', 5, 'Me cogió un aguacero y con la funda todo quedó seco.', 'Gris carbón'],
    ['Viviana Rosero', '4 dic. 2026', 5, 'Los divisores se mueven fácil y la correa no lastima el hombro.', 'Verde militar'],
    ['Leonardo Agudelo', '21 nov. 2026', 4, 'Protege muy bien. Es algo grande si solo llevas la cámara.', 'Negro'],
    ['Karen Suárez', '7 nov. 2026', 5, 'Me caben la cámara, el cargador y las baterías.', 'Gris carbón'],
  ]),
  bolsoCompacto: de([
    ['Natalia Forero', '16 dic. 2026', 5, 'Lo llevo en el cinturón cuando camino y casi no se siente.', 'Negro'],
    ['Germán Osorio', '1 dic. 2026', 4, 'Resiste la lluvia normal. Cabe la cámara con un solo lente.', 'Gris carbón'],
    ['Laura Camila Díaz', '18 nov. 2026', 5, 'Perfecto para viajar ligera.', 'Gris carbón'],
    ['Rubén Escobar', '4 nov. 2026', 4, 'Buen tamaño y buena cremallera. El bolsillo de afuera es pequeño.', 'Negro'],
  ]),
  kitBaterias: de([
    ['Milena Guzmán', '19 dic. 2026', 5, 'Cargo las dos a la vez mientras desayuno.', 'Kit x2'],
    ['Jhon Jairo Ríos', '6 dic. 2026', 5, 'Con el kit de cuatro grabo un evento completo sin afanes.', 'Kit x4'],
    ['Sandra Bolívar', '24 nov. 2026', 4, 'Rinden bien. La luz del cargador brilla bastante de noche.', 'Kit x2'],
    ['Emilio Cadena', '10 nov. 2026', 5, 'Encajan perfecto en la Cámara DV HD.', 'Kit x2'],
  ]),
}

/** Filtros por tema: sale el que mencione alguna reseña del producto, máximo dos. */
const TEMAS: [tema: string, patron: RegExp][] = [
  ['Calidad de video', /video|imagen|grab|4K/i],
  ['Envío', /lleg[óo]|empac/i],
  ['Sonido', /sonido|suena|oigo/i],
  ['Batería', /batería|cargo/i],
  ['Tamaño', /tamaño|pequeñ|delgad|grande|cabe|talla/i],
  ['Comodidad', /cómod|liger|hombro|fácil/i],
  ['Calidad', /calidad|acabado|excelente|bonit|precios/i],
]

export type Filtro = { id: string; texto: string; total: number; lista: Resena[] }
export type DatosResenas = {
  titulo: string
  promedio: number
  total: number
  distribucion: { stars: number; count: number }[]
  fotos: string[]
  filtros: Filtro[]
}

/** Reparto de ejemplo por estrellas, coherente con el promedio y el total que ya muestra el producto. */
function repartir(promedio: number, total: number) {
  const falta = 5 - promedio
  const [cuatro, tres, dos, una] = [0.5, 0.13, 0.04, 0.03].map((x) => Math.round(x * falta * total))
  return [total - cuatro - tres - dos - una, cuatro, tres, dos, una]
}

/** Lo que el diseño fija para la cámara. */
const DISENO: Record<string, { titulo: string; reparto: number[]; fotos: string[] }> = {
  camaraDV: { titulo: 'Reseñas de la cámara', reparto: [115, 9, 3, 0, 1], fotos: ['1', '2', '3', '4', '5'].map(img) },
}

/** Reseñas de un producto; `null` si no tiene. */
export function resenasDe(p: Product): DatosResenas | null {
  const lista = resenas[p.id]
  const datos = compra[p.id]
  const total = datos?.resenas
  if (!lista || !total) return null
  const d = DISENO[p.id]
  const reparto = d?.reparto ?? repartir(p.rating, total)
  const temas = TEMAS.map(([texto, patron]) => ({ texto, lista: lista.filter((r) => patron.test(r.texto)) }))
    .filter((t) => t.lista.length > 0)
    .slice(0, 2)
  return {
    titulo: d?.titulo ?? 'Reseñas de compradores',
    promedio: p.rating,
    total,
    distribucion: reparto.map((count, i) => ({ stars: 5 - i, count })),
    fotos: d?.fotos ?? (datos.galeria ?? []).slice(0, 5).map((f) => f.thumb),
    filtros: [
      { id: 'todas', texto: 'Todas', total, lista },
      { id: 'fotos', texto: 'Con fotos', total: Math.round((total * 24) / 128), lista: lista.slice(0, 3) },
      { id: 'cinco', texto: '5 estrellas', total: reparto[0], lista: lista.filter((r) => r.estrellas === 5) },
      ...temas.map((t) => ({ id: t.texto, texto: t.texto, total: t.lista.length, lista: t.lista })),
    ],
  }
}
