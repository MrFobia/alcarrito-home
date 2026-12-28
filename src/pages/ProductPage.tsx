import { useEffect } from 'react'
import { findProduct, type Product } from '../data/catalog'
import { shortName } from '../data/ficha/productos'
import { CompraHero } from '../components/ficha/CompraHero'
import { useGaleria } from '../components/ficha/useGaleria'
import { useSeleccion } from '../components/ficha/useSeleccion'
import { FichaTecnica } from '../components/ficha/FichaTecnica'
import { CompranJuntos } from '../components/ficha/CompranJuntos'
import { Resenas } from '../components/ficha/Resenas'
import { Preguntas } from '../components/ficha/Preguntas'
import { MasDeTienda } from '../components/ficha/MasDeTienda'
import { Relacionados } from '../components/ficha/Relacionados'
import { DockFicha } from '../components/ficha/DockFicha'
import { Dock } from '../components/Dock'
import { EmptyState } from 'antonia-bookcase'
import { DESKTOP, useMedia } from '../useMedia'

/**
 * Ficha de producto (Figma 3307:276): compra · ficha técnica · combo · reseñas · preguntas · más de la tienda ·
 * relacionados · dock. Ficha técnica, reseñas y preguntas solo se pintan si el producto tiene datos (devuelven null si no).
 * La galería queda fija mientras pasa la información (a un lado en escritorio, arriba en móvil y tablet) y se libera en el
 * combo. En escritorio las preguntas van en la columna de información.
 */
export function ProductPage({ id }: { id: string }) {
  const p = findProduct(id)
  if (!p)
    return (
      <main className="mx-auto max-w-[1440px] px-canva py-10 desktop:py-24">
        <EmptyState title="No encontramos este producto" description="Puede que ya no esté disponible. Vuelve al inicio para seguir explorando." />
        <Dock />
      </main>
    )

  // key: al cambiar de producto se reinician la variante, la cantidad y los filtros.
  return <Ficha key={p.id} product={p} />
}

function Ficha({ product: p }: { product: Product }) {
  const seleccion = useSeleccion(p)
  const galeria = useGaleria(p)
  const desktop = useMedia(DESKTOP)

  // Con varias fichas abiertas, la pestaña dice cuál es cada una.
  useEffect(() => {
    const antes = document.title
    document.title = `${shortName[p.id] ?? p.name} · AlCarrito`
    return () => {
      document.title = antes
    }
  }, [p])

  return (
    <main>
      <CompraHero product={p} seleccion={seleccion} galeria={galeria}>
        <FichaTecnica product={p} />
        {desktop && <Preguntas product={p} />}
      </CompraHero>
      <CompranJuntos product={p} seleccion={seleccion} />
      <Resenas product={p} />
      {!desktop && <Preguntas product={p} />}
      <MasDeTienda product={p} />
      <Relacionados product={p} />
      <DockFicha product={p} seleccion={seleccion} />
    </main>
  )
}
