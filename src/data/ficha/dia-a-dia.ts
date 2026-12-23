import { allProducts } from '../catalog'
import grabarse from '../../assets/ficha/conoce/capitulo-01.jpg'
import lente from '../../assets/ficha/conoce/capitulo-02.jpg'
import frente from '../../assets/ficha/conoce/capitulo-03.jpg'

export type MomentoDiaADia = { titulo: string; texto: string; imagen: string; alt: string }
type Texto = [titulo: string, texto: string, alt: string]

// El espacio después de un número no se parte: «38 mm» queda siempre en la misma línea.
const unir = (t: string) => t.replace(/(\d) /g, '$1\u00a0')

const momentos = (imagenes: string[], textos: Texto[]): MomentoDiaADia[] =>
  textos.map(([titulo, texto, alt], i) => ({ titulo, texto: unir(texto), alt, imagen: imagenes[i] }))

/** Las tres fotos de relleno: en uso, sobre fondo oscuro y la del catálogo. `fotos` indica de qué producto se toman las dos primeras. */
const de = (id: string, grupo: string, textos: Texto[], fotos = id) => {
  // Grupo e id van separados: Vite no resuelve una variable que incluya «/».
  const uso = new URL(`../../assets/ficha/relleno/${grupo}/${fotos}-uso.jpg`, import.meta.url).href
  const oscura = new URL(`../../assets/ficha/relleno/${grupo}/${fotos}-oscura.jpg`, import.meta.url).href
  return momentos([uso, oscura, allProducts[id]!.image], textos)
}

/**
 * Sección 02 · «Así es en el día a día»: tres respuestas para decidir la compra (cómo se usa, qué aguanta, qué necesita).
 * Las cifras salen de la ficha técnica; los consejos de uso son contenido por validar.
 */
export const diaADia: Record<string, MomentoDiaADia[]> = {
  camaraDV: momentos([grabarse, lente, frente], [
    ['Cómo te grabas sin ayuda', 'La pantalla de 3 pulgadas gira hacia ti, así ves el encuadre mientras grabas.', 'Mujer grabándose con la cámara sobre un trípode en una mesa al aire libre'],
    ['Qué cambia con el gran angular', 'Entra más escena en cada toma, algo útil en espacios pequeños. Si no lo necesitas, lo desmontas.', 'Cámara con su lente gran angular desmontado'],
    ['Cómo pasas los videos al celular', 'Por Wi-Fi, con la app para iOS y Android. También puedes conectarla por USB-C.', 'Cámara negra de frente sobre fondo oscuro'],
  ]),
  studio: de('studio', 'tecnologia', [
    ['Cómo suenan', 'La cancelación de 42 dB baja el ruido del bus y de la oficina. Para oír lo que pasa a tu alrededor, activa el modo ambiente.', 'Mujer con los audífonos puestos mientras trabaja en una laptop en una oficina luminosa'],
    ['Cuánto dura la batería', 'Hasta 40 h con la cancelación activa. Con 10 minutos de carga por USB-C tienes 5 h más.', 'Audífonos negros con almohadillas acolchadas sobre una superficie de piedra oscura'],
    ['Cómo los llevas', 'Pesan 248 g, se pliegan y traen estuche rígido. Se conectan a 2 dispositivos a la vez, como el celular y el computador.', 'Audífonos negros de frente sobre fondo claro'],
  ]),
  parlante: de('parlante', 'tecnologia', [
    ['Dónde lo usas', 'Pesa 320 g y cabe en la mochila. Se conecta por Bluetooth hasta a 10 m si no hay obstáculos.', 'Parlante naranja en un parque'],
    ['Qué aguanta', 'Resiste salpicaduras (IPX5), pero no lo sumerjas en la piscina.', 'Parlante naranja de tela sobre fondo oscuro'],
    ['Cuánto dura la batería', 'Hasta 12 h de música. Se carga por USB-C en 2 h.', 'Parlante naranja de frente'],
  ]),
  parlanteAtelier: de('parlanteAtelier', 'tecnologia', [
    ['Cómo suena', 'El sonido sale en 360° con 30 W y se escucha parejo en toda la sala. Puedes enlazar hasta 4 parlantes.', 'Parlante hexagonal en una sala'],
    ['Dónde lo pones', 'Mide 24 cm de alto y funciona conectado a la corriente: ubícalo cerca de un tomacorriente.', 'Parlante hexagonal sobre madera oscura'],
    ['Cómo se conecta', 'Por Bluetooth, Wi-Fi o cable de 3,5 mm. No tiene micrófono, así que no sirve para llamadas.', 'Parlante hexagonal de frente'],
  ]),
  camara: de('camara', 'tecnologia', [
    ['Cómo salen las fotos', 'Cada foto mide 62 × 46 mm y se revela en 90 segundos.', 'Joven con la cámara instantánea en una terraza'],
    ['Qué necesitas para usarla', 'Funciona con 2 pilas AA, que vienen en la caja. La película se vende por separado o en el kit con 20.', 'Cámara instantánea lila sobre fondo oscuro'],
    ['Qué tan fácil es', 'El flash es automático y el espejo junto al lente te ayuda con las selfies. Enfoca desde 0,6 m.', 'Cámara instantánea lila de frente'],
  ]),
  mirrorless: de('mirrorless', 'tecnologia', [
    ['Para qué te sirve', 'Cambias de lente para retratos, paisajes o video 4K. La estabilización de 5 ejes reduce el movimiento al grabar a mano.', 'Fotógrafo usando la cámara en una calle'],
    ['Qué necesitas para empezar', 'El cuerpo viene sin lente: si es tu primera cámara, elige la opción con lente 18-55 mm. La tarjeta SD se compra aparte.', 'Cámara y lente desmontado sobre piedra oscura'],
    ['Cuánto dura la batería', 'Unas 380 fotos por carga. El cuerpo pesa 410 g.', 'Cámara mirrorless negra de frente'],
  ]),
  kitCreador: de('kitCreador', 'tecnologia', [
    ['Qué puedes grabar', 'Video HD 1080p con el micrófono apuntando a tu voz. La pantalla abatible te deja ver el encuadre.', 'Creadora grabándose con la cámara y el micrófono'],
    ['Qué viene en la caja', 'Cámara, trípode, micrófono, 2 baterías, cargador y tarjeta de memoria: todo para empezar el primer día.', 'Cámara, trípode y micrófono sobre fondo oscuro'],
    ['Cómo lo llevas', 'El kit pesa 1,1 kg y trae bolsa de transporte. El trípode sube hasta 32 cm, pensado para usar sobre una mesa.', 'Piezas del kit alineadas sobre fondo claro'],
  ]),
  libreta: de('libreta', 'hogar', [
    ['Cómo se escribe', 'El papel de 120 g evita que la tinta pase al otro lado de la hoja.', 'Mujer escribiendo en un café junto a una libreta verde olivo'],
    ['Cómo la llevas', 'Es tamaño A5 (14,8 × 21 cm) y pesa 420 g. La banda elástica la mantiene cerrada en la mochila.', 'Libreta verde con elástico sobre madera oscura'],
    ['Qué tan resistente es', 'Tiene 192 hojas cosidas a hilo y tapa dura forrada en tela. El bolsillo interior guarda notas sueltas.', 'Libreta verde olivo vista en diagonal'],
  ]),
  termo: de('termo', 'hogar', [
    ['Cuánto conserva la temperatura', 'Hasta 24 h en frío y 12 h en caliente, gracias a la doble pared al vacío.', 'Hombre bebiendo del termo en un sendero'],
    ['Dónde cabe', 'El de 1 L mide 28,5 cm de alto y 8,3 cm de ancho. Va bien en la mochila, pero no en el portavasos del carro.', 'Termo verde azulado sobre piedra oscura'],
    ['Cómo se lava', 'El termo a mano y la tapa en el lavavajillas. Por la boca de 6,5 cm entran el hielo y un cepillo.', 'Termo verde azulado de frente'],
  ]),
  reloj: de('reloj', 'hogar', [
    ['Cómo queda puesto', 'La caja mide 38 mm y tiene 9 mm de grosor: es de tamaño medio y cabe bajo el puño de la camisa. Pesa 62 g.', 'Hombre con camisa de lino mirando el reloj en su muñeca'],
    ['Qué aguanta', 'El cristal de zafiro resiste los rayones de todos los días. Soporta lluvia y salpicaduras (3 ATM), pero no la ducha ni la piscina.', 'Reloj sobre una piedra oscura, con el cristal y la caja de acero de cerca'],
    ['Qué cuidado necesita', 'La pila dura unos 3 años y la cambias en la tienda. Si eliges correa de cuero, mantenla seca para que no se marque.', 'Reloj de frente con su correa de cuero café'],
  ]),
  tenis: de('tenis', 'hogar', [
    ['Cómo quedan', 'La horma es normal: pide tu talla de siempre. El cuero se ajusta a tu pie con el uso.', 'Mujer caminando con tenis blancos en la ciudad'],
    ['Qué aguantan', 'La suela de caucho vulcanizado agarra bien en la ciudad. Como son de cuero, evita los charcos y la lluvia fuerte.', 'Tenis blancos sobre madera oscura'],
    ['Cómo se limpian', 'Con un paño húmedo, nunca en la lavadora. La plantilla se puede sacar para airearla.', 'Par de tenis blancos con suela de caucho'],
  ]),
  lampara: de('lampara', 'hogar', [
    ['Cómo ilumina', 'Da una luz cálida de 2700 K con 3 niveles: el bajo para ambientar y el alto para leer.', 'Mujer leyendo junto a una lámpara de madera'],
    ['Dónde la pones', 'Mide 32 cm de alto y 18 cm de diámetro, así que cabe en una mesa de noche. El cable es de 1,8 m.', 'Lámpara de listones encendida sobre madera oscura'],
    ['Qué cuidado necesita', 'La luz LED integrada dura unas 25 000 h. Limpia la madera con un paño seco.', 'Lámpara de nogal de frente'],
  ]),
  dialTermo: de('dialTermo', 'hogar', [
    ['Para qué sirve el dial', 'Lo giras para controlar el volumen, el brillo o el desplazamiento. Funciona con macOS, Windows y iPadOS.', 'Hombre girando el dial en su escritorio'],
    ['Cuánto espacio ocupa', 'El dial mide 7 cm de diámetro y su base no se desliza. El termo es de 500 ml.', 'Dial y termo negros sobre madera oscura'],
    ['Cuánto dura', 'La batería del dial llega a 4 semanas y se carga por USB-C. El termo conserva el calor 12 h y el frío 24 h.', 'Dial y termo negros juntos'],
  ]),
  difusor: de('difusor', 'hogar', [
    ['A qué huele', 'Ámbar y madera tiene notas de ámbar, sándalo y vainilla. La intensidad es media: se nota sin saturar.', 'Mujer en su habitación junto al difusor'],
    ['Dónde lo pones', 'En una superficie plana de la sala, el cuarto o el estudio. Déjalo lejos de niños y mascotas.', 'Difusor de vidrio violeta sobre piedra oscura'],
    ['Cuánto dura', 'Los 100 ml rinden hasta 3 meses. Después compras la recarga y usas el mismo frasco.', 'Difusor de vidrio violeta con varillas negras'],
  ]),
  sd64: de('sd64', 'accesorios', [
    ['Cuánto puedes guardar', 'En la de 64 GB caben cientos de fotos y más de 9 h de video HD.', 'Manos sosteniendo una tarjeta SD junto a una cámara'],
    ['Con qué funciona', 'Con cámaras y lectores compatibles con SDXC. Para grabar en 4K te conviene la tarjeta UHS-I.', 'Tarjeta SD negra sobre piedra oscura'],
    ['Qué aguanta', 'Agua, golpes y los rayos X del aeropuerto. El interruptor lateral evita que borres archivos por error.', 'Tarjeta SD negra de frente'],
  ]),
  sdUhs: de('sdUhs', 'accesorios', [
    ['Para qué te sirve', 'Para grabar video 4K y tomar fotos en ráfaga: escribe hasta a 60 MB/s.', 'Manos sosteniendo una tarjeta SD junto a una cámara'],
    ['Con qué funciona', 'Con cámaras SD y SDXC. Si la tuya solo graba en Full HD, una tarjeta Clase 10 te alcanza.', 'Tarjeta SD negra sobre piedra oscura'],
    ['Qué aguanta', 'Agua, golpes y los rayos X del aeropuerto. Funciona entre -25 y 85 °C.', 'Tarjeta SD negra de frente'],
  ], 'sd64'),
  bolsoDV: de('bolsoDV', 'accesorios', [
    ['Cómo se lleva', 'Al hombro, con la correa acolchada y ajustable, o del asa superior. Vacío pesa 680 g.', 'Viajero con el bolso de cámara cruzado'],
    ['Qué protege', 'La espuma de 10 mm amortigua los golpes y el nailon repele el agua. Si llueve fuerte, usa la funda incluida.', 'Bolso gris acolchado sobre piedra oscura'],
    ['Qué cabe', 'Tu cámara y sus accesorios, en un interior de 24 × 12 × 18 cm con divisores que puedes mover.', 'Bolso gris de cámara de frente'],
  ]),
  bolsoCompacto: de('bolsoCompacto', 'accesorios', [
    ['Cómo se lleva', 'Al hombro o en el cinturón, porque la correa se quita. Vacío pesa 540 g.', 'Viajero con el bolso cruzado en una calle empedrada'],
    ['Qué protege', 'La cremallera sellada resiste la lluvia (IPX3), pero no lo sumerjas. Los divisores son acolchados.', 'Bolso gris acolchado sobre piedra oscura'],
    ['Qué cabe', 'Una cámara, un lente y 2 accesorios. Por fuera mide 22 × 12 × 17 cm.', 'Bolso gris compacto de frente'],
  ], 'bolsoDV'),
  kitBaterias: de('kitBaterias', 'accesorios', [
    ['Con qué cámaras funciona', 'Con la Cámara DV HD y la Mirrorless SL24.', 'Hombre con su cámara y una batería de repuesto con su cargador sobre la mesa'],
    ['Cuánto tardan en cargar', 'Unas 2 h por USB-C, y puedes cargar las dos a la vez. Una luz muestra el estado de cada batería.', 'Baterías y cargador doble sobre piedra oscura'],
    ['Cuánto duran', 'Más de 500 ciclos de carga. Úsalas entre 0 y 45 °C.', 'Cámara, baterías y accesorios sobre fondo claro'],
  ]),
}
