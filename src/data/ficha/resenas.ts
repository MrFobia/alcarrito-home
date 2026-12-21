export type Resena = {
  id: string
  nombre: string
  ciudad: string
  rating: number
  texto: string
  /** Foto de perfil; sin ella se dibujan las iniciales. */
  avatar?: string
  conFotos?: boolean
  /** Variante comprada. `id` solo si tiene ficha en `allProducts`. */
  variante: { id?: string; nombre: string; precio: number; image: string }
  /** Dato de ejemplo (no viene de Figma), para que filtros y página 2 tengan efecto. */
  ejemplo?: boolean
}

export type DatosResenas = { promedio: number; total: number; conFotos: number; titulo: string; resenas: Resena[] }

const img = (n: string) => new URL(`../../assets/ficha/resenas/${n}`, import.meta.url).href

export const resenas: Record<string, DatosResenas> = {
  camaraDV: {
    titulo: 'Reseñas de la cámara',
    promedio: 4.7,
    total: 48,
    conFotos: 14,
    resenas: [
      {
        id: 'camila', nombre: 'Camila Restrepo', ciudad: 'Medellín', rating: 5.0, avatar: img('avatar-camila.jpg'), conFotos: true,
        texto: '“La probé grabando en estudio oscuro y la pantalla abatible hace el encuadre súper ágil. La batería extra del kit rinde toda la tarde.”',
        variante: { id: 'camaraDV', nombre: 'Cámara DV HD', precio: 1249900, image: img('var-camara.jpg') },
      },
      {
        id: 'santiago', nombre: 'Santiago Mejía', ciudad: 'Bogotá', rating: 5.0, avatar: img('avatar-santiago.jpg'),
        texto: '“Liviana en el morral y el zoom responde sin perder nitidez en viajes. Llegó al día siguiente con guía Inter Rapidísimo.”',
        variante: { nombre: 'Kit SD 64 GB', precio: 1329900, image: img('var-sd.jpg') },
      },
      {
        id: 'valentina', nombre: 'Valentina Ortiz', ciudad: 'Cali', rating: 4.9, avatar: img('avatar-valentina.jpg'), conFotos: true,
        texto: '“El lente gran angular desmontable da tomas amplias en interiores y pasar clips por Wi-Fi al celular toma segundos.”',
        variante: { id: 'kitCreador', nombre: 'Kit Creador', precio: 1389000, image: img('var-kit.png') },
      },
      {
        id: 'andres', nombre: 'Andrés Gómez', ciudad: 'Barranquilla', rating: 5.0, ejemplo: true,
        texto: '“La batería dura más de lo que esperaba y el Kit Creador trae todo lo necesario para grabar desde el primer día.”',
        variante: { id: 'kitCreador', nombre: 'Kit Creador', precio: 1389000, image: img('var-kit.png') },
      },
      {
        id: 'laura', nombre: 'Laura Pardo', ciudad: 'Bucaramanga', rating: 4.5, conFotos: true, ejemplo: true,
        texto: '“Buena imagen en exteriores; con poca luz se nota algo de ruido, pero el video en HD se ve fluido.”',
        variante: { id: 'camaraDV', nombre: 'Cámara DV HD', precio: 1249900, image: img('var-camara.jpg') },
      },
      {
        id: 'julian', nombre: 'Julián Cárdenas', ciudad: 'Pereira', rating: 4.0, ejemplo: true,
        texto: '“Cumple para vlogs y viajes. Me hubiera gustado un poco más de duración de la batería en grabación continua.”',
        variante: { id: 'camaraDV', nombre: 'Cámara DV HD', precio: 1249900, image: img('var-camara.jpg') },
      },
    ],
  },
}
