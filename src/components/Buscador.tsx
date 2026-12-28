import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Button, Icon, SearchInput } from 'antonia-bookcase'
import microfono from '../assets/iconos/microfono.svg'
import camara from '../assets/iconos/camara.svg'
import { searchable, type Category } from '../data/catalog'
import { POPULARES, buscar, buscarCategorias, categorias, completar, partir } from '../data/buscar'
import { subcategorias } from '../data/home'
import { goToProduct, goToSearch } from '../router'
import { DESKTOP, TABLET, useMedia } from '../useMedia'
import { PanelBusqueda, type Grupo, type Opcion } from './PanelBusqueda'

const CLAVE = 'alcarrito:busquedas'
const leerRecientes = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}
const guardarRecientes = (v: string[]) => {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(v))
  } catch {
    // Sin almacenamiento (modo privado): las recientes duran lo que dure la página.
  }
}

const ETIQUETA = 'Busca productos, marcas o tiendas'
const POPULARES_PANEL = [...POPULARES, 'Parlantes', 'Tenis', 'Bolsos'].map((t) => t.toLowerCase())

type Props = {
  /** Texto y categoría de la página de resultados. */
  texto?: string
  categoria?: Category
  /** Panel abierto. Lo guarda el encabezado, que también oscurece la página. */
  abierto: boolean
  onAbierto: (v: boolean) => void
}

/**
 * Buscador del sitio: el Search input de CAOS con categoría (en «Todas» al empezar) y el panel de Figma (AlCarrito
 * 2248:185936). La versión instalada de CAOS aún no trae la composición nueva del campo (lupa dentro; borrar, micrófono y
 * cámara a la derecha; label que sube): se ajusta aquí y en `.buscador` (index.css). Su panel no se usa: sin `suggestions`
 * no abre, y las flechas, Enter y Escape del nuestro se atienden aquí. En celular, abierto ocupa toda la pantalla.
 */
export function Buscador({ texto = '', categoria, abierto, onAbierto }: Props) {
  const id = useId()
  const raiz = useRef<HTMLDivElement>(null)
  const campo = useRef<HTMLInputElement>(null)
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)
  const [q, setQ] = useState(texto)
  const [cat, setCat] = useState<string>(categoria ?? 'todas')
  const [recientes, setRecientes] = useState(leerRecientes)
  const [activa, setActiva] = useState(-1)

  // Al llegar a otros resultados (enlace, atrás del navegador, filtro) el campo muestra esa búsqueda.
  const ruta = `${texto}|${categoria ?? ''}`
  const [rutaPrevia, setRutaPrevia] = useState(ruta)
  if (rutaPrevia !== ruta) {
    setRutaPrevia(ruta)
    setQ(texto)
    setCat(categoria ?? 'todas')
  }

  const enCat = cat === 'todas' ? undefined : (cat as Category)
  const guardar = (v: string[]) => {
    setRecientes(v)
    guardarRecientes(v)
  }
  const abrir = () => {
    if (!abierto) onAbierto(true)
  }
  const cerrar = () => {
    onAbierto(false)
    setActiva(-1)
  }

  const ir = (valor: string, enCategoria = enCat) => {
    const t = valor.trim()
    if (t) guardar([t, ...recientes.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 4))
    cerrar()
    campo.current?.blur() // en celular, cierra el teclado
    const producto = searchable.find((p) => p.name === t)
    const universo = categorias.find((c) => c.name === t)
    if (producto) {
      setQ('')
      goToProduct(producto.id)
    } else if (universo) goToSearch('', universo.category)
    else {
      setQ(t)
      goToSearch(t, enCategoria)
    }
  }

  // Lo que muestra el panel, en el orden en que lo recorren las flechas.
  const busqueda = q.trim()
  const resultados = busqueda ? buscar(busqueda, enCat) : []
  const populares: Grupo = { titulo: 'Búsquedas populares', opciones: POPULARES_PANEL.map((texto) => ({ tipo: 'popular', texto })) }
  const grupos: Grupo[] = []
  let productos: Grupo | undefined
  if (!busqueda) {
    grupos.push({ titulo: 'Búsquedas recientes', opciones: recientes.map((texto) => ({ tipo: 'reciente', texto })) }, populares)
  } else {
    const frases = completar(busqueda, enCat)
    // «audíf» propone «Audífonos en Audio Studio»: el tema es la subcategoría que empieza por lo escrito, si la hay.
    const tema = subcategorias.find((s) => partir(s.nombre, busqueda)[1])?.nombre ?? busqueda
    const porNombre = buscarCategorias(busqueda).map((c): Opcion => ({ tipo: 'categoria', texto: 'Todo', categoria: c.category }))
    const conResultados = [...new Set(resultados.map((p) => p.category))]
      .filter((c) => !porNombre.some((o) => o.tipo === 'categoria' && o.categoria === c))
      .map((c): Opcion => ({ tipo: 'categoria', texto: tema[0].toUpperCase() + tema.slice(1), categoria: c }))
    grupos.push(
      { titulo: 'Sugerencias', opciones: frases.map((texto) => ({ tipo: 'frase', texto })) },
      { titulo: 'En categorías', opciones: enCat ? [] : [...porNombre, ...conResultados].slice(0, 2) },
    )
    if (resultados.length) productos = { titulo: 'Productos', opciones: resultados.slice(0, 3).map((producto) => ({ tipo: 'producto', producto })) }
    else if (grupos.every((g) => !g.opciones.length)) grupos.push(populares)
  }
  const visibles = grupos.filter((g) => g.opciones.length)
  const listas = productos ? [...visibles, productos] : visibles
  const opciones = listas.flatMap((g) => g.opciones)

  const elegir = (o: Opcion) => {
    if (o.tipo === 'producto') {
      cerrar()
      campo.current?.blur()
      setQ('')
      goToProduct(o.producto.id)
    } else if (o.tipo === 'categoria') {
      if (o.texto === 'Todo') {
        cerrar()
        campo.current?.blur()
        goToSearch('', o.categoria)
      } else ir(o.texto.toLowerCase(), o.categoria)
    } else ir(o.texto)
  }

  // Lo que se evita aquí no llega al componente de CAOS; el resto (Enter para buscar, Escape para borrar) sigue igual.
  const teclas = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const total = opciones.length + 1
      if (!abierto) onAbierto(true)
      setActiva((a) => ((a + 1 + (e.key === 'ArrowDown' ? 1 : -1) + total) % total) - 1)
    } else if (e.key === 'Enter' && abierto && opciones[activa] && !e.nativeEvent.isComposing) {
      e.preventDefault()
      elegir(opciones[activa])
    } else if (e.key === 'Escape' && abierto) {
      e.preventDefault()
      cerrar()
    }
  }

  // La opción activa siempre queda a la vista dentro del panel.
  useEffect(() => {
    if (activa >= 0) document.getElementById(`${id}-${activa}`)?.scrollIntoView({ block: 'nearest' })
  }, [activa, id])

  // Tocar fuera cierra el panel.
  useEffect(() => {
    if (!abierto) return
    const fuera = (e: PointerEvent) => {
      if (raiz.current?.contains(e.target as Node)) return
      onAbierto(false)
      setActiva(-1)
    }
    document.addEventListener('pointerdown', fuera)
    return () => document.removeEventListener('pointerdown', fuera)
  }, [abierto, onAbierto])

  // El panel llega hasta el borde de la ventana y desplaza su contenido. En el hero el campo está más abajo y se mueve con el scroll.
  useLayoutEffect(() => {
    if (!abierto || !tablet) return
    const el = raiz.current!
    const medir = () => el.style.setProperty('--libre', `${Math.max(240, window.innerHeight - el.getBoundingClientRect().bottom - 24)}px`)
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', medir)
    }
  }, [abierto, tablet])

  const pantalla = abierto && !tablet

  return (
    <div
      ref={raiz}
      role="search"
      className="buscador relative"
      data-lleno={q ? '' : undefined}
      data-abierto={abierto ? '' : undefined}
      style={{ '--etiqueta': `"${ETIQUETA}"` } as CSSProperties}
      // Sale con Tab o pasa al selector de categoría. Sin destino (se ocultó el teclado del celular) sigue abierto.
      onBlur={(e) => {
        const a = e.relatedTarget as HTMLElement | null
        if (abierto && a && !(e.currentTarget.contains(a) && !a.closest('[data-figma-part="Box Area"]'))) cerrar()
      }}
    >
      <div className="barra">
        {pantalla && (
          <button type="button" aria-label="Cerrar la búsqueda" className="volver" onClick={() => { cerrar(); campo.current?.blur() }}>
            <Icon name="chevron-left" size={24} />
          </button>
        )}
        <div className="relative min-w-0 flex-1">
          <SearchInput
            ref={campo}
            label={ETIQUETA}
            placeholder={abierto ? 'Ej.: audífonos bluetooth' : desktop ? ETIQUETA : '¿Qué estás buscando?'}
            state={abierto ? 'active' : 'default'}
            value={q}
            onValueChange={(v) => {
              setQ(v)
              setActiva(-1)
              abrir()
            }}
            onSearch={(v) => ir(v)}
            onFocus={abrir}
            onClick={abrir}
            onKeyDown={teclas}
            aria-expanded={abierto}
            aria-controls={abierto ? listas.map((g) => `${id}-${g.opciones[0].tipo}`).join(' ') : undefined}
            aria-activedescendant={abierto && opciones[activa] ? `${id}-${activa}` : undefined}
            // En celular no cabe el selector: la categoría se elige en los resultados.
            categories={tablet ? [{ value: 'todas', label: 'Todas' }, ...categorias.map((c) => ({ value: c.category, label: c.name }))] : undefined}
            category={cat}
            onCategoryChange={setCat}
          />
          <div className="absolute inset-y-0 right-3 flex items-center gap-1">
            {q && (
              <button
                type="button"
                aria-label="Borrar la búsqueda"
                onMouseDown={(e) => e.preventDefault()} // el campo no pierde el foco
                onClick={() => {
                  setQ('')
                  campo.current?.focus()
                }}
                className="relative mr-1 grid size-4 cursor-pointer place-items-center rounded-sm text-ink before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon name="close" size={16} />
              </button>
            )}
            <Button variant="tertiary" size="xs" iconOnly aria-label="Buscar por voz">
              <img src={microfono} alt="" width={20} height={20} className="max-w-none shrink-0" />
            </Button>
            <Button variant="tertiary" size="xs" iconOnly aria-label="Buscar con una foto">
              <img src={camara} alt="" width={20} height={20} className="max-w-none shrink-0" />
            </Button>
          </div>
        </div>
      </div>
      <p role="status" className="sr-only">{abierto && busqueda ? (resultados.length === 1 ? '1 resultado' : `${resultados.length} resultados`) : ''}</p>
      {abierto && (
        <PanelBusqueda
          id={id}
          q={busqueda}
          grupos={visibles}
          productos={productos}
          total={resultados.length}
          activa={activa}
          onElegir={elegir}
          onQuitar={(t) => {
            guardar(recientes.filter((r) => r !== t))
            setActiva(-1)
            campo.current?.focus()
          }}
          onBorrar={() => {
            guardar([])
            setActiva(-1)
            campo.current?.focus()
          }}
          onVerTodo={() => ir(busqueda)}
        />
      )}
    </div>
  )
}
