import type { ReactNode } from 'react'
import { Breadcrumb, BreadcrumbItem, Button, ButtonCorner, Card, Chip, ChipGroup, NumberPicker, StarRating, Tag } from 'antonia-bookcase'
import { formatCOP, type Product } from '../../data/catalog'
import { shortName, tiendaDe } from '../../data/ficha/productos'
import { compra, envioNeutro, pagos, politicas } from '../../data/ficha/compra'
import { resenas } from '../../data/ficha/resenas'
import { useCart } from '../../cart'
import { irA } from '../../scroll'
import type { Seleccion } from './useSeleccion'
import type { Galeria } from './useGaleria'
import { DESKTOP, TABLET, useMedia } from '../../useMedia'

const rating = (n: number) => n.toLocaleString('es-CO', { maximumFractionDigits: 1 })
const line = <div role="separator" className="h-px w-full shrink-0 bg-white/[.14]" />

/** Nombre de la fila de variantes con lo elegido: «Color: Negro». */
function Etiqueta({ nombre, valor }: { nombre: string; valor?: string }) {
  return (
    <span className="text-[12px] font-medium leading-5 text-[#b8c2d1]">
      {nombre}{valor && <>: <span className="text-white">{valor}</span></>}
    </span>
  )
}

/**
 * Sección 01 · Hero de producto y compra abierta (Figma 3307:280): breadcrumb y vendedor, riel de miniaturas, foto
 * principal, columna de compra y «Sobre…». La foto cambia con las miniaturas; el chip de kit cambia el precio.
 * En escritorio la galería queda fija a la izquierda y la columna derecha pasa con el scroll; `children` son las
 * secciones que siguen en esa columna.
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
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)

  // Si la ficha tiene la sección de reseñas, el conteo es el de esa sección y lleva a ella.
  const conResenas = resenas[p.id]
  const totalResenas = conResenas?.total ?? d?.resenas
  // Las fotos son del primer color; al elegir otro se avisa para que nadie espere verlo en la foto.
  const colorDeFotos = d?.colores?.[0]
  const avisoFotos = colorDeFotos && colorSel && colorSel.id !== colorDeFotos.id
  const envio = d?.envio ?? envioNeutro

  // En móvil las miniaturas van debajo de la foto.
  const riel = fotos.length > 1 && (
    <ul className="flex shrink-0 gap-2 overflow-x-auto [scrollbar-width:none] tablet:w-[68px] tablet:flex-col tablet:gap-3 tablet:overflow-visible" aria-label="Fotos del producto">
      {fotos.map((f, i) => (
        <li key={f.thumb}>
          <button
            onClick={() => verFoto(i)}
            aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
            aria-current={i === activa}
            className={`block size-14 cursor-pointer tablet:size-[68px] overflow-hidden rounded-xl -outline-offset-2 tablet:outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent ${
              i === activa ? 'border-2 border-white' : 'border border-[#ffffff29]'
            }`}
          >
            <img src={f.thumb} alt="" className="size-full object-cover" />
          </button>
        </li>
      ))}
    </ul>
  )
  const sobre = d?.sobre && (
  <div className="flex flex-col items-start gap-2 desktop:border-t desktop:border-white/[.14] desktop:pt-10">
    <h2 className="text-[16px] font-semibold leading-5 text-white">{d.sobre.titulo}</h2>
    <p className="text-[14px] leading-[21px] text-[#adb8c7]">{d.sobre.texto}</p>
    {/* En escritorio esa sección sigue justo debajo. */}
    {!desktop && <Button variant="tertiary" size="xs" onClick={() => irA('dia-a-dia')}>Ver cómo es en el día a día</Button>}
  </div>
          )

  return (
    <section aria-label="Producto y compra" className="mx-auto max-w-[1440px] px-canva pb-10 pt-4 desktop:pb-24 desktop:pt-6">
      <div className="flex flex-col items-start gap-2 tablet:h-[26px] tablet:flex-row tablet:items-center tablet:justify-between">
        <Breadcrumb>
          <BreadcrumbItem href="#">Inicio</BreadcrumbItem>
          <BreadcrumbItem href="#universos">{d?.categoria ?? p.category}</BreadcrumbItem>
          <BreadcrumbItem current truncate>{d?.crumb ?? shortName[p.id] ?? p.name}</BreadcrumbItem>
        </Breadcrumb>
        <span className="text-[12px] font-medium leading-5 text-[#b8c2d1]">
          Vendido por {tienda.name}{tienda.oficial ? ' · Tienda oficial' : ''}
        </span>
      </div>

      <div className="mt-4 grid gap-6 tablet:mt-6 desktop:grid-cols-[756fr_532fr] desktop:gap-10">
        <div className="min-w-0">
          {/* 120 = encabezado compacto (96) + 24. El alto deja libre abajo el espacio del dock. */}
          <div className="flex flex-col gap-3 tablet:flex-row tablet:gap-4 desktop:sticky desktop:top-[120px] desktop:h-[calc(100dvh-224px)] desktop:max-h-[760px] desktop:min-h-[420px]">
  {tablet && riel}
  <Card
    variant="photo"
    contrast="on-canva"
    interactive
    src={fotos[activa].foto}
    alt={activa ? (fotos[activa].alt ?? p.name) : p.name}
    veil={false}
    className="!h-[344px] !w-full min-w-0 tablet:!h-[540px] tablet:flex-1 desktop:!h-full"
    action={
      <ButtonCorner
        variant="favorite"
        contrast="on-canva"
        pressed={fav}
        aria-label={fav ? `Quitar ${p.name} de favoritos` : `Guardar ${p.name} en favoritos`}
        onClick={() => toggleFav(p.id)}
      />
    }
  />
  {!tablet && riel}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6 desktop:gap-10">
        <div className="flex min-w-0 flex-col gap-[14px]">
          <div className="flex flex-wrap items-center gap-2.5">
  <StarRating readOnly size="sm" value={Math.round(p.rating)} label={`${rating(p.rating)} de 5 estrellas`} />
  <span className="text-[12px] font-medium leading-5 text-[#c2ccdb]">
    {rating(p.rating)}
    {totalResenas && ' · '}
    {totalResenas && (conResenas ? (
      <button type="button" onClick={() => irA('resenas')} className="cursor-pointer underline underline-offset-4 outline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-accent">{totalResenas} reseñas</button>
    ) : `${totalResenas} reseñas`)}
    {d?.vendidos && ` · ${d.vendidos} vendidos`}
  </span>
          </div>
          <h1 className="text-[24px] font-medium leading-8 tablet:text-[26px] tracking-[-0.01em] text-white">{p.name}</h1>
          <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 tablet:flex-nowrap">
  <div className="flex flex-col gap-1.5">
    <div className="flex flex-wrap items-center gap-x-2">
      <span className="text-[24px] font-bold leading-[32px] tablet:text-[32px] tablet:leading-[41px] text-white">{formatCOP(price)}</span>
      {oldPrice && <span className="text-[14px] leading-5 text-[#8f99a8] line-through">Antes {formatCOP(oldPrice)}</span>}
      {discount > 0 && <Tag type="success" size="sm" iconLeft={false}>{`-${discount} %`}</Tag>}
    </div>
    <span className="text-[12px] leading-5 text-[#a3adbd]">{d?.oferta ?? 'IVA incluido'}</span>
  </div>
  <div className="w-40 shrink-0">
    <NumberPicker aria-label="Cantidad" value={sel.qty} min={1} max={maxQty} onValueChange={(v) => sel.setQty(v ?? 1)} fullWidth />
  </div>
          </div>

          {(d?.kits || d?.colores) && line}
          {d?.kits && (
  <div id="ficha-variante" className="flex flex-col gap-2">
    <Etiqueta nombre={d.kitLabel ?? 'Kit'} valor={kitSel?.label} />
    <ChipGroup aria-label={d.kitLabel ?? 'Kit'} selectionMode="single" value={kitSel ? [kitSel.id] : []} onValueChange={(v) => v[0] && sel.setKit(v[0])}>
      {d.kits.map((k) => (
        <Chip key={k.id} value={k.id} icon={false}>{k.price != null ? `${k.label} · ${formatCOP(k.price)}` : k.label}</Chip>
      ))}
    </ChipGroup>
    {d.kitLabel === 'Talla' && (
      <p role={sel.error ? 'alert' : undefined} className={`text-[12px] leading-5 ${sel.error ? 'font-medium text-ds-text-semantic-error-secondary' : 'text-[#a3adbd]'}`}>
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
    {avisoFotos && <p className="text-[12px] leading-5 text-[#a3adbd]">Las fotos muestran {colorDeFotos.label.toLowerCase()}.</p>}
  </div>
          )}
          {d?.stock != null && <p className="text-[12px] font-medium leading-5 text-[#73d9a6]">Stock inmediato · {d.stock} unidades disponibles</p>}

          <div className="flex flex-col gap-2.5 tablet:flex-row">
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
  <Button id="ficha-agregar" variant="secondary" className="min-w-0 tablet:flex-1" onClick={() => sel.validar() && add(sel.producto, sel.qty)}>Agregar al carrito</Button>
          </div>

          {line}
          <div className="flex items-center justify-between gap-4">
  <div className="flex min-w-0 flex-col gap-0.5">
    <span className="text-[13px] font-semibold leading-5 text-white">{envio.titulo}</span>
    <span className="text-[12px] leading-5 text-[#adb8c7]">{envio.detalle}</span>
  </div>
  <Button variant="tertiary" size="xs" className="shrink-0" onClick={() => notify('Pronto podrás cambiar la ciudad de envío')}>Cambiar ciudad</Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
  <div className="flex min-w-0 flex-col gap-0.5">
    <span className="text-[13px] font-semibold leading-5 text-white">Medios de pago</span>
    <span className="text-[12px] leading-5 text-[#adb8c7]">{pagos.detalle}</span>
  </div>
  <ul className="flex gap-2 pt-1.5" aria-label="Medios de pago aceptados">
    {pagos.logos.map((l) => (
      <li key={l.nombre} className="flex h-7 w-11 items-center justify-center overflow-hidden rounded bg-white outline outline-1 -outline-offset-1 outline-[#e2e4e8]">
        <img src={l.src} alt={l.nombre} style={{ width: l.w, height: l.h }} className="object-contain" />
      </li>
    ))}
  </ul>
          </div>
          {line}
          <div className="flex items-center justify-between gap-4">
  <div className="flex min-w-0 flex-col gap-0.5">
    <span className="text-[13px] font-semibold leading-5 text-white">Políticas de la tienda</span>
    <span className="text-[12px] leading-5 text-[#adb8c7]">{d?.politicas ?? (d?.sobre ? politicas.camara : politicas.neutro)}</span>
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
