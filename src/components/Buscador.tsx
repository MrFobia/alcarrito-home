import { useRef, useState } from 'react'
import { Button, Icon, SearchInput } from 'antonia-bookcase'
import microfono from '../assets/iconos/microfono.svg'
import camara from '../assets/iconos/camara.svg'
import { searchable, type Category } from '../data/catalog'
import { POPULARES, buscar, buscarCategorias, categorias } from '../data/buscar'
import { goToProduct, goToSearch } from '../router'
import { DESKTOP, TABLET, useMedia } from '../useMedia'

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

/**
 * Buscador del sitio: el Search input de CAOS con categoría (en «Todas» al empezar), sugerencias mientras se escribe y,
 * con el campo vacío, búsquedas recientes y populares. La versión instalada de CAOS aún no trae la composición
 * nueva de Figma (lupa dentro del campo; borrar, micrófono y cámara a la derecha): se ajusta aquí y en `.buscador`
 * (index.css). Se busca con Enter o al elegir una sugerencia. `texto` y `categoria` son los de la página de resultados.
 */
export function Buscador({ texto = '', categoria }: { texto?: string; categoria?: Category }) {
  const campo = useRef<HTMLInputElement>(null)
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)
  const [q, setQ] = useState(texto)
  const [cat, setCat] = useState<string>(categoria ?? 'todas')
  const [recientes, setRecientes] = useState(leerRecientes)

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

  const ir = (valor: string) => {
    const t = valor.trim()
    if (t) guardar([t, ...recientes.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 4))
    ;(document.activeElement as HTMLElement | null)?.blur() // en celular, cierra el teclado
    const producto = searchable.find((p) => p.name === t)
    const universo = categorias.find((c) => c.name === t)
    if (producto) {
      setQ('')
      goToProduct(producto.id)
    } else if (universo) goToSearch('', universo.category)
    else goToSearch(t, enCat)
  }

  const escribiendo = q.trim().length > 0
  const sugeridas = escribiendo
    ? [
        ...buscarCategorias(q).map((c) => ({ value: c.name, label: `${c.name} · Categoría` })),
        ...buscar(q, enCat).slice(0, 5).map((p) => p.name),
      ]
    : []

  return (
    <div role="search" className="buscador relative" data-lleno={q ? '' : undefined}>
      <SearchInput
        ref={campo}
        label="Busca productos, marcas o tiendas"
        placeholder={desktop ? 'Busca productos, marcas o tiendas' : '¿Qué estás buscando?'}
        value={q}
        onValueChange={setQ}
        onSearch={ir}
        // En celular no cabe el selector: la categoría se elige en los resultados.
        categories={tablet ? [{ value: 'todas', label: 'Todas' }, ...categorias.map((c) => ({ value: c.category, label: c.name }))] : undefined}
        category={cat}
        onCategoryChange={setCat}
        suggestions={escribiendo ? { keywords: sugeridas, popular: sugeridas.length ? undefined : POPULARES } : { recent: recientes, popular: POPULARES }}
        onClearRecent={() => guardar([])}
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
  )
}
