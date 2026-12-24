import { useState } from 'react'
import { SearchInput } from 'antonia-bookcase'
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
 * con el campo vacío, búsquedas recientes y populares. El componente va tal cual, con su lupa como botón. `texto` y `categoria` son los de la página de resultados.
 */
export function Buscador({ texto = '', categoria }: { texto?: string; categoria?: Category }) {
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
    <div role="search">
      <SearchInput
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
    </div>
  )
}
