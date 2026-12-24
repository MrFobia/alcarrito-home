import { useEffect } from 'react'
import { findProduct, type Product } from '../data/catalog'
import { shortName } from '../data/ficha/productos'
import { CompraHero } from '../components/ficha/CompraHero'
import { DiaADia } from '../components/ficha/DiaADia'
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
 * Ficha de producto (Figma 3307:276). Orden de Figma: 01 compra · 02 día a día · 03 ficha técnica · 04 combo ·
 * 05 reseñas · 06 preguntas · 07 más de la tienda · 08 relacionados · dock. Las secciones 02, 03, 05 y 06 solo se
 * pintan si el producto tiene datos (devuelven null si no).
 * En escritorio la galería queda fija a la izquierda y a la derecha pasan 01, 02, 03 y 06; después siguen 04, 05, 07 y 08 a
 * todo el ancho.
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
        {desktop && (
          <>
            <DiaADia product={p} galeria={galeria} />
            <FichaTecnica product={p} />
            <Preguntas product={p} />
          </>
        )}
      </CompraHero>
      {!desktop && (
        <>
          <DiaADia product={p} galeria={galeria} />
          <FichaTecnica product={p} />
        </>
      )}
      <CompranJuntos product={p} seleccion={seleccion} />
      <Resenas product={p} />
      {!desktop && <Preguntas product={p} />}
      <MasDeTienda product={p} />
      <Relacionados product={p} />
      <DockFicha product={p} seleccion={seleccion} />
    </main>
  )
}
