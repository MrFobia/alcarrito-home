import { useEffect } from 'react'
import { Breadcrumb, BreadcrumbItem, Button, Chip, ChipGroup, EmptyState } from 'antonia-bookcase'
import type { Category } from '../data/catalog'
import { POPULARES, buscar, categorias, nombreCategoria } from '../data/buscar'
import { ProductCard } from '../components/ProductCard'
import { Dock } from '../components/Dock'
import { goToSearch } from '../router'

/** Resultados del buscador: lo que se buscó, cuántos hay, filtro por categoría y la grilla. */
export function SearchPage({ q, cat }: { q: string; cat?: Category }) {
  const enTodas = buscar(q)
  const lista = cat ? enTodas.filter((p) => p.category === cat) : enTodas
  const conResultados = categorias.filter((c) => c.category === cat || enTodas.some((p) => p.category === c.category))
  const titulo = q ? `Resultados para «${q}»` : (nombreCategoria(cat) ?? 'Todos los productos')

  useEffect(() => {
    const antes = document.title
    document.title = `${titulo} · AlCarrito`
    return () => {
      document.title = antes
    }
  }, [titulo])

  return (
    <main className="mx-auto min-h-[60vh] max-w-[1440px] px-canva pb-10 pt-4 desktop:pb-24 desktop:pt-6">
      <Breadcrumb>
        <BreadcrumbItem href="#">Inicio</BreadcrumbItem>
        <BreadcrumbItem current>{q ? 'Búsqueda' : titulo}</BreadcrumbItem>
      </Breadcrumb>
      <h1 className="mt-6 text-[24px] font-medium leading-8 tracking-[-0.01em] text-white [overflow-wrap:anywhere] tablet:text-[30px] tablet:leading-[39px]">{titulo}</h1>
      <p role="status" className="mt-1 text-[14px] leading-5 text-sub">
        {lista.length} {lista.length === 1 ? 'producto' : 'productos'}{q && cat ? ` en ${nombreCategoria(cat)}` : ''}
      </p>

      {enTodas.length > 0 && (
        <ChipGroup
          aria-label="Filtrar por categoría"
          selectionMode="single"
          value={[cat ?? 'todas']}
          onValueChange={(v) => v[0] && goToSearch(q, v[0] === 'todas' ? undefined : (v[0] as Category))}
          className="mt-5 flex flex-wrap gap-2"
        >
          {[
            <Chip key="todas" value="todas" icon={false}>Todas</Chip>,
            ...conResultados.map((c) => <Chip key={c.category} value={c.category} icon={false}>{c.name}</Chip>),
          ]}
        </ChipGroup>
      )}

      {lista.length > 0 ? (
        <div className="mt-5 grid gap-4 tablet:mt-7 tablet:grid-cols-2 tablet:gap-5 desktop:grid-cols-3 wide:grid-cols-4">
          {lista.map((p) => <ProductCard key={p.id} product={p} height={360} />)}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center gap-6">
          <EmptyState
            title={enTodas.length ? `No hay resultados en ${nombreCategoria(cat)}` : 'No encontramos productos con esa búsqueda'}
            description={enTodas.length ? 'Sí hay en otras categorías.' : 'Revisa cómo está escrito o prueba con una de estas búsquedas.'}
          />
          {enTodas.length ? (
            <Button onClick={() => goToSearch(q)}>Ver en todas las categorías</Button>
          ) : (
            <ChipGroup aria-label="Búsquedas populares" className="flex flex-wrap justify-center gap-2">
              {POPULARES.map((t) => <Chip key={t} icon={false} onClick={() => goToSearch(t)}>{t}</Chip>)}
            </ChipGroup>
          )}
        </div>
      )}
      <Dock />
    </main>
  )
}
