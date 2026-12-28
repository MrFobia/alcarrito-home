import type { ReactNode } from 'react'
import { Button, Icon } from 'antonia-bookcase'
import iconoBuscar from '../assets/iconos/buscar.svg'
import iconoCategoria from '../assets/iconos/categoria.svg'
import { formatCOP, type Category, type Product } from '../data/catalog'
import { nombreCategoria, partir } from '../data/buscar'

export type Opcion =
  | { tipo: 'reciente' | 'popular' | 'frase'; texto: string }
  | { tipo: 'categoria'; texto: string; categoria: Category }
  | { tipo: 'producto'; producto: Product }

export type Grupo = { titulo: string; opciones: Opcion[] }

type Props = {
  /** Base de los `id`: la opción n es `${id}-${n}`; el campo la señala con aria-activedescendant. */
  id: string
  q: string
  grupos: Grupo[]
  productos?: Grupo
  total: number
  activa: number
  onElegir: (o: Opcion) => void
  onQuitar: (texto: string) => void
  onBorrar: () => void
  onVerTodo: () => void
}

/** Lo escrito va en peso normal y lo que se completa, en negrita. */
function Completado({ texto, q }: { texto: string; q: string }) {
  const [antes, escrito, despues] = partir(texto, q)
  return <><b className="font-semibold">{antes}</b>{escrito}<b className="font-semibold">{despues}</b></>
}

/**
 * Panel del buscador (Figma AlCarrito 2248:185936): recientes y populares con el campo vacío; frases, categorías y productos
 * al escribir. El foco se queda en el campo, que recorre las opciones con las flechas. Las medidas están en `.panel-busqueda`.
 */
export function PanelBusqueda({ id, q, grupos, productos, total, activa, onElegir, onQuitar, onBorrar, onVerTodo }: Props) {
  const opcion = (o: Opcion, i: number, className: string, contenido: ReactNode) => (
      <li key={i} id={`${id}-${i}`} role="option" aria-selected={i === activa} data-activa={i === activa || undefined} onClick={() => onElegir(o)} className={className}>
        {contenido}
      </li>
  )
  const fila = (o: Opcion, i: number) => {
    if (o.tipo === 'producto')
      return opcion(o, i, 'opcion opcion-producto', <>
        <img src={o.producto.image} alt="" className="foto" />
        <span className="flex min-w-0 flex-col gap-1">
          <span className="nombre">{o.producto.name}</span>{' '}
          <span className="text-[16px] font-semibold leading-5 text-ink">{formatCOP(o.producto.price)}</span>
        </span>
      </>)
    if (o.tipo === 'popular') return opcion(o, i, 'opcion-chip', o.texto)
    if (o.tipo === 'categoria')
      return opcion(o, i, 'opcion', <>
        <img src={iconoCategoria} alt="" width={16} height={16} />
        <span className="truncate">{o.texto} en <b className="font-semibold">{nombreCategoria(o.categoria)}</b></span>
      </>)
    return opcion(o, i, 'opcion', <>
      {o.tipo === 'reciente' ? <Icon name="clock" size={16} variant="line" className="shrink-0" /> : <img src={iconoBuscar} alt="" width={16} height={16} />}
      <span className="truncate">{o.tipo === 'frase' ? <Completado texto={o.texto} q={q} /> : o.texto}</span>
    </>)
  }
  /** `desde`: posición de su primera opción entre todas las del panel. */
  const grupo = (g: Grupo, desde: number) => {
    const tipo = g.opciones[0].tipo
    const recientes = tipo === 'reciente'
    return (
      <section key={g.titulo} className={`grupo grupo-${tipo}`}>
        <div className={`flex items-center justify-between gap-4 ${recientes ? 'min-h-11' : ''}`}>
          <h2 className="text-[16px] font-semibold leading-5 text-ink">{g.titulo}</h2>
          {recientes && <Button variant="tertiary" size="sm" onClick={onBorrar}>Borrar historial</Button>}
        </div>
        <div className="flex gap-2">
          <ul role="listbox" aria-label={g.titulo} id={`${id}-${tipo}`} className="lista">{g.opciones.map((o, i) => fila(o, desde + i))}</ul>
          {/* Fuera de la lista: una opción no puede contener botones. Cada uno queda frente a su búsqueda. */}
          {recientes && (
            <div className="lista !w-auto shrink-0">
              {g.opciones.map((o) => o.tipo === 'reciente' && (
                <button key={o.texto} type="button" className="quitar" aria-label={`Quitar «${o.texto}» de las búsquedas recientes`} onClick={() => onQuitar(o.texto)}>
                  <Icon name="close" size={20} />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  return (
    // El clic no le quita el foco al campo: en celular, el teclado no se cierra a mitad de camino.
    <div className="panel-busqueda" onMouseDown={(e) => e.preventDefault()}>
      <div className={productos ? 'columnas' : 'columnas sola'}>
        <div className="columna">
          {q && !total && <p className="text-[14px] leading-5 text-body">No encontramos resultados para «{q}». Prueba con una de estas búsquedas.</p>}
          {grupos.map((g, i) => grupo(g, grupos.slice(0, i).reduce((n, x) => n + x.opciones.length, 0)))}
        </div>
        {productos && (
          <div className="columna columna-productos">
            {grupo(productos, grupos.reduce((n, x) => n + x.opciones.length, 0))}
            <Button variant="tertiary" size="sm" className="self-start" onClick={onVerTodo}>
              {total === 1 ? `Ver el resultado para «${q}»` : `Ver los ${total} resultados para «${q}»`}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
