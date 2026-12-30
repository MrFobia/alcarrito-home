import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Breadcrumb, BreadcrumbItem, Button, ButtonCorner, Card, Chip, ChipGroup, NumberPicker, StarRating, Tag } from 'antonia-bookcase'
import { formatCOP, type Product } from '../../data/catalog'
import { shortName, tiendaDe } from '../../data/ficha/productos'
import { compra, envioNeutro, pagos, politicas } from '../../data/ficha/compra'
import { resenasDe } from '../../data/ficha/resenas'
import { useCart } from '../../cart'
import { irA } from '../../scroll'
import { Cambia } from './Cambia'
import { Claves } from './Claves'
import { GaleriaMovil } from './GaleriaMovil'
import { BAJO_LA_FOTO } from './medidas'
import type { Seleccion } from './useSeleccion'
import type { Galeria } from './useGaleria'
import { DESKTOP, useMedia } from '../../useMedia'

const rating = (n: number) => n.toLocaleString('es-CO', { maximumFractionDigits: 1 })
const line = <div role="separator" className="h-px w-full shrink-0 bg-line desktop:bg-divisor" />

/** Nombre de la fila de variantes con lo elegido: «Color: Negro». */
function Etiqueta({ nombre, valor }: { nombre: string; valor?: string }) {
  return (
    <span className="text-[12px] font-semibold leading-5 text-sub">
      {nombre}{valor && <>: <span className="text-ink">{valor}</span></>}
    </span>
  )
}

/**
 * Sección 01 · Hero de producto y compra abierta (Figma 3307:280): breadcrumb y vendedor, galería, columna de compra con lo
 * principal del producto y «Sobre…». La foto cambia con las miniaturas (o deslizando); el chip de kit cambia el precio.
 * La galería queda fija: a la izquierda en escritorio y arriba en móvil y tablet, mientras pasa la información.
 * `children` son las secciones que siguen en la columna de información.
 */
export function CompraHero({ product: p, seleccion: sel, galeria: g, children }: { product: Product; seleccion: Seleccion; galeria: Galeria; children?: ReactNode }) {
  const { add, setOpen, favorites, toggleFav, notify } = useCart()
  const d = compra[p.id]
  const tienda = tiendaDe(p)
  const { fotos, activa, verFoto } = g
  const { price, kitSel, colorSel } = sel
  // El precio anterior es el de la variante base: con otra variante no se compara.
  const oldPrice = price === p.price ? p.oldPrice : undefined
  const discount = oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0
  const fav = favorites.has(p.id)
  const maxQty = d?.stock ?? 99
  const desktop = useMedia(DESKTOP)

  // La foto nueva entra sobre la anterior: sin el fondo detrás se vería un parpadeo oscuro.
  const marco = useRef<HTMLDivElement>(null)
  const anterior = useRef(fotos[activa].foto)
  useLayoutEffect(() => {
    const antes = anterior.current
    anterior.current = fotos[activa].foto
    const img = marco.current?.querySelector<HTMLImageElement>('[data-figma-part="Canva"] img')
    if (!img || antes === fotos[activa].foto || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    img.parentElement!.style.background = `url("${antes}") center / cover`
    img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2, 0, 0, 1)' })
  }, [activa, fotos])

  // Si la ficha tiene la sección de reseñas, el conteo es el de esa sección y lleva a ella.
  const conResenas = resenasDe(p)
  const totalResenas = conResenas?.total ?? d?.resenas
  // Las fotos son del primer color; al elegir otro se avisa para que nadie espere verlo en la foto.
  const colorDeFotos = d?.colores?.[0]
  const avisoFotos = colorDeFotos && colorSel && colorSel.id !== colorDeFotos.id
  const envio = d?.envio ?? envioNeutro

  const riel = fotos.length > 1 && (
    <ul className="flex w-[68px] shrink-0 flex-col gap-3 overflow-y-auto [scrollbar-width:none]" aria-label="Fotos del producto">
      {fotos.map((f, i) => (
        <li key={f.thumb}>
          <button
            onClick={() => verFoto(i)}
            aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
            aria-current={i === activa}
            className={`ficha-mini block size-[68px] cursor-pointer overflow-hidden rounded-xl -outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus ${
              i === activa ? 'border-2 border-ink' : 'border border-line'
            }`}
          >
            <img src={f.thumb} alt="" className="size-full object-cover" />
          </button>
        </li>
      ))}
    </ul>
  )
  const sobre = d?.sobre && (
    <div className="flex flex-col items-start gap-2 border-t border-line pt-10 desktop:border-divisor">
      <h2 className="titulo-item text-ink">{d.sobre.titulo}</h2>
      <p className="max-w-[70ch] text-[14px] font-light leading-5 text-apoyo">{d.sobre.texto}</p>
    </div>
  )
  const favorito = (
    <ButtonCorner
      className="favorito-ficha"
      variant="favorite"
      contrast="on-canva"
      pressed={fav}
      aria-label={fav ? `Quitar ${p.name} de favoritos` : `Guardar ${p.name} en favoritos`}
      onClick={() => toggleFav(p.id)}
    />
  )

  return (
    <section aria-label="Producto y compra" className="px-canva pt-4 desktop:pb-24 desktop:pt-6">
      <div className="flex flex-col items-start gap-2 tablet:min-h-8 tablet:flex-row tablet:items-center tablet:justify-between">
        <Breadcrumb>
          <BreadcrumbItem href="#">Inicio</BreadcrumbItem>
          <BreadcrumbItem href="#universos">{d?.categoria ?? p.category}</BreadcrumbItem>
          <BreadcrumbItem current truncate>{d?.crumb ?? shortName[p.id] ?? p.name}</BreadcrumbItem>
        </Breadcrumb>
        <span className="text-[12px] font-light leading-5 text-sub">
          Vendido por {tienda.name}{tienda.oficial ? ' · Tienda oficial' : ''}
        </span>
      </div>

      {/* En móvil es flex y no grid: así la foto queda fija a lo largo de toda la información. */}
      <div className="mt-4 flex flex-col tablet:mt-6 desktop:grid desktop:grid-cols-[minmax(0,1fr)_clamp(420px,34vw,560px)] desktop:gap-10">
        {desktop ? (
          <div className="min-w-0">
            {/* 120 = encabezado compacto (96) + 24. El alto deja libre abajo el espacio del dock. */}
            <div ref={marco} className="sticky top-[120px] flex h-[calc(100dvh-224px)] min-h-[420px] gap-4">
              {riel}
              <Card
                variant="photo"
                contrast="on-canva"
                src={fotos[activa].foto}
                alt={fotos[activa].alt ?? p.name}
                veil={false}
                className="!h-full !w-full min-w-0 flex-1"
                action={favorito}
              />
            </div>
          </div>
        ) : (
          <div className="z-20 -mx-canva h-[clamp(200px,28dvh,360px)] bg-canvas shadow-[var(--shadow-ds-on-canva-md)] tablet:h-[38dvh] [@media(min-height:600px)]:sticky [@media(min-height:600px)]:top-[124px] [@media(min-height:600px)]:tablet:top-20">
            <GaleriaMovil galeria={g} nombre={p.name}>{favorito}</GaleriaMovil>
          </div>
        )}

        <div className={`flex min-w-0 flex-col ${desktop ? 'gap-10' : '-mx-canva gap-6 bg-card px-canva pb-10 pt-5'}`}>
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
  <StarRating readOnly size="sm" value={Math.round(p.rating)} label={`${rating(p.rating)} de 5 estrellas`} />
  <span className="flex items-center gap-1 text-[12px] font-light leading-5 text-sub">
    {rating(p.rating)}
    {totalResenas && <span aria-hidden="true">·</span>}
    {totalResenas && (conResenas ? (
      <Button variant="tertiary" size="xs" onClick={() => irA('resenas')}>{`${totalResenas} reseñas`}</Button>
    ) : `${totalResenas} reseñas`)}
    {d?.vendidos && <><span aria-hidden="true">·</span>{` ${d.vendidos} vendidos`}</>}
  </span>
          </div>
          <h1 className="titulo-seccion text-ink">{p.name}</h1>
          <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 tablet:flex-nowrap">
  <div className="flex flex-col gap-2">
    <div className="flex flex-wrap items-center gap-x-2">
      <span className="titulo-seccion text-ink"><Cambia valor={price}>{formatCOP(price)}</Cambia></span>
      {/* El precio anterior y el descuento bajan juntos cuando no caben al lado. */}
      {oldPrice && (
        <span className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-[14px] font-light leading-5 text-spec line-through">Antes {formatCOP(oldPrice)}</span>
          {discount > 0 && <Tag type="success" size="sm" iconLeft={false}>{`-${discount} %`}</Tag>}
        </span>
      )}
    </div>
    <span className="text-[12px] font-light leading-5 text-apoyo">{d?.oferta ?? 'IVA incluido'}</span>
  </div>
  <div className="w-40 shrink-0">
    <NumberPicker aria-label="Cantidad" value={sel.qty} min={1} max={maxQty} onValueChange={(v) => sel.setQty(v ?? 1)} fullWidth />
  </div>
          </div>

          {(d?.kits || d?.colores) && line}
          {d?.kits && (
  <div id="ficha-variante" className={`flex flex-col gap-2 ${BAJO_LA_FOTO}`}>
    <Etiqueta nombre={d.kitLabel ?? 'Kit'} valor={kitSel?.label} />
    <ChipGroup aria-label={d.kitLabel ?? 'Kit'} selectionMode="single" value={kitSel ? [kitSel.id] : []} onValueChange={(v) => v[0] && sel.setKit(v[0])}>
      {d.kits.map((k) => (
        <Chip key={k.id} value={k.id} type={k.price != null ? 'primary-box' : 'primary'} icon={false}>{k.price != null ? `${k.label} · ${formatCOP(k.price)}` : k.label}</Chip>
      ))}
    </ChipGroup>
    {d.kitLabel === 'Talla' && (
      <p role="alert" className={`text-[12px] leading-5 ${sel.error ? 'font-semibold text-ds-text-semantic-error-secondary' : 'font-light text-apoyo'}`}>
        {sel.error ? 'Elige tu talla para continuar.' : 'La horma es normal: pide tu talla de siempre.'}
      </p>
    )}
  </div>
          )}
          {d?.colores && (
  <div className="flex flex-col gap-2">
    <Etiqueta nombre={d.colorLabel ?? 'Color'} valor={colorSel?.label} />
    <ChipGroup aria-label={d.colorLabel ?? 'Color'} selectionMode="single" value={colorSel ? [colorSel.id] : []} onValueChange={(v) => v[0] && sel.setColor(v[0])}>
      {d.colores.map((c) => (
        <Chip key={c.id} value={c.id} icon={false}>{c.label}</Chip>
      ))}
    </ChipGroup>
    {avisoFotos && <p className="text-[12px] font-light leading-5 text-apoyo">Las fotos muestran {colorDeFotos.label.toLowerCase()}.</p>}
  </div>
          )}
          {d?.stock != null && <p className="text-[12px] font-semibold leading-5 text-exito">Stock inmediato · {d.stock} unidades disponibles</p>}

          <div id="ficha-botones" className="flex flex-col gap-2 tablet:flex-row">
  <Button
    className="min-w-0 tablet:flex-1"
    onClick={() => {
      if (!sel.validar()) return
      add(sel.producto, sel.qty)
      setOpen(true)
    }}
  >
    Comprar ahora
  </Button>
  <Button variant="secondary" className="min-w-0 tablet:flex-1" onClick={() => sel.validar() && add(sel.producto, sel.qty)}>Agregar al carrito</Button>
          </div>

          <Claves product={p} seleccion={sel} />
          {line}
          <div className="flex items-center justify-between gap-4">
  <div className="flex min-w-0 flex-col gap-0.5">
    <span className="text-[14px] font-semibold leading-5 text-ink">{envio.titulo}</span>
    <span className="text-[12px] font-light leading-5 text-apoyo">{envio.detalle}</span>
  </div>
  <Button variant="tertiary" size="xs" className="shrink-0" onClick={() => notify('Pronto podrás cambiar la ciudad de envío')}>Cambiar ciudad</Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
  <div className="flex min-w-0 flex-col gap-0.5">
    <span className="text-[14px] font-semibold leading-5 text-ink">Medios de pago</span>
    <span className="text-[12px] font-light leading-5 text-apoyo">{pagos.detalle}</span>
  </div>
  <ul className="flex gap-2 pt-2" aria-label="Medios de pago aceptados">
    {pagos.logos.map((l) => (
      <li key={l.nombre} className="flex h-7 w-11 items-center justify-center overflow-hidden rounded-lg bg-[var(--color-ds-background-general-white-unicolor)]">
        <img src={l.src} alt={l.nombre} style={{ width: l.w, height: l.h }} className="object-contain" />
      </li>
    ))}
  </ul>
          </div>
          {line}
          <div className="flex items-center justify-between gap-4">
  <div className="flex min-w-0 flex-col gap-0.5">
    <span className="text-[14px] font-semibold leading-5 text-ink">Políticas de la tienda</span>
    <span className="text-[12px] font-light leading-5 text-apoyo">{d?.politicas ?? (d?.sobre ? politicas.camara : politicas.neutro)}</span>
  </div>
          </div>
        </div>
        {sobre}
        {children}
        </div>
      </div>
    </section>
  )
}
