/**
 * Los puntos junto a la compra que no salen tal cual de otra sección. `beneficio` dice algo que «Sobre…» no cuenta, y
 * `filas` son dos datos de la ficha técnica que no están ya en «Características».
 */
export const claves: Record<string, { beneficio: string; filas: [string, string] }> = {
  camaraDV: { beneficio: 'Pasas tus fotos y videos al celular por Wi-Fi, con la app para iOS y Android.', filas: ['Batería', 'Peso'] },
  studio: { beneficio: 'Se conectan a 2 dispositivos a la vez, como el celular y el computador.', filas: ['Micrófonos', 'Peso'] },
  parlante: { beneficio: 'Resiste salpicaduras, así que puedes usarlo al aire libre.', filas: ['Alcance', 'Peso'] },
  parlanteAtelier: { beneficio: 'Lo conectas por Bluetooth, Wi-Fi o cable de 3,5 mm.', filas: ['Potencia', 'Altura'] },
  camara: { beneficio: 'El flash es automático y el espejo junto al lente te ayuda con las selfies.', filas: ['Formato de foto', 'Alimentación'] },
  mirrorless: { beneficio: 'La pantalla táctil abatible te deja ver el encuadre desde arriba o desde abajo.', filas: ['Visor', 'Conexión'] },
  kitCreador: { beneficio: 'El micrófono apunta a tu voz y la pantalla abatible te muestra el encuadre mientras grabas.', filas: ['Batería', 'Memoria'] },
  libreta: { beneficio: 'El bolsillo interior guarda tus notas sueltas.', filas: ['Hojas', 'Interior'] },
  termo: { beneficio: 'Cabe en la mochila y la tapa se lava en el lavavajillas.', filas: ['Capacidad', 'Tapa'] },
  reloj: { beneficio: 'Es de tamaño medio y cabe bajo el puño de la camisa.', filas: ['Movimiento', 'Resistencia al agua'] },
  tenis: { beneficio: 'La plantilla se saca para airearla y el cuero se limpia con un paño húmedo.', filas: ['Forro', 'Plantilla'] },
  lampara: { beneficio: 'La luz LED integrada dura unas 25 000 h, así no cambias bombillas.', filas: ['Potencia', 'Altura'] },
  dialTermo: { beneficio: 'Funciona con macOS, Windows y iPadOS, y la batería del dial dura hasta 4 semanas.', filas: ['Temperatura', 'Peso del set'] },
  difusor: { beneficio: 'Cuando se acaba, compras la recarga y usas el mismo frasco.', filas: ['Aroma', 'Varillas'] },
  sd64: { beneficio: 'El interruptor lateral evita que borres archivos por error.', filas: ['Capacidad', 'Escritura'] },
  sdUhs: { beneficio: 'Resiste agua, golpes y los rayos X del aeropuerto.', filas: ['Capacidad', 'Escritura'] },
  bolsoDV: { beneficio: 'Lo llevas al hombro con la correa acolchada o del asa superior.', filas: ['Bolsillos', 'Peso'] },
  bolsoCompacto: { beneficio: 'Los divisores acolchados protegen tu equipo de los golpes.', filas: ['Material', 'Capacidad'] },
  kitBaterias: { beneficio: 'Cargas dos baterías a la vez en unas 2 h.', filas: ['Voltaje', 'Ciclos de carga'] },
}
