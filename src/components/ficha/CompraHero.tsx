import { useState } from 'react'
import { Breadcrumb, BreadcrumbItem, Button, ButtonCorner, Card, Chip, ChipGroup, NumberPicker, NumberRating, StarRating, Tag } from 'antonia-bookcase'
import { formatCOP, type Product } from '../../data/catalog'
import { shortName, tiendaDe } from '../../data/ficha/productos'
import { compra, envioNeutro, pagos, politicas } from '../../data/ficha/compra'
import { useCart } from '../../cart'
import { DESKTOP, TABLET, useMedia } from '../../useMedia'

const rating = (n: number) => n.toLocaleString('es-CO', { maximumFractionDigits: 1 })
const line = <div role="separator" className="h-px w-full shrink-0 bg-white/[.14]" />

/**
 * Sección 01 · Hero de producto y compra abierta (Figma 3307:280): breadcrumb y vendedor, riel de miniaturas, foto
 * principal, «Sobre…» y columna de compra. La foto cambia con las miniaturas; el chip de kit cambia el precio.
 */
export function CompraHero({ product: p }: { product: Product }) {
  const { add, setOpen, favorites, toggleFav, notify } = useCart()
  const d = compra[p.id]
  const tienda = tiendaDe(p)
  const galeria = d?.galeria ?? [{ thumb: p.image, foto: p.image }]
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  // Arranca en la variante que cuesta el precio del producto (la base), aunque no sea la primera de la fila.
  const [kit, setKit] = useState((d?.kits?.find((k) => k.price === p.price) ?? d?.kits?.[0])?.id)
  const [color, setColor] = useState(d?.colores?.[0]?.id)

  const kitSel = d?.kits?.find((k) => k.id === kit)
  const price = kitSel?.price ?? p.price
  const discount = p.oldPrice && p.oldPrice > price ? Math.round((1 - price / p.oldPrice) * 100) : 0
  const fav = favorites.has(p.id)
  const maxQty = d?.stock ?? 99
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)

  const conteo = [`${rating(p.rating)}`, d?.resenas ? `${d.resenas} reseñas` : null, d?.vendidos ? `${d.vendidos} vendidos` : null].filter(Boolean).join(' · ')
  const envio = d?.envio ?? envioNeutro

  // En móvil las miniaturas van debajo de la foto; «Sobre…» baja después de la compra hasta que hay dos columnas.
  const riel = galeria.length > 1 && (
    <ul className="flex shrink-0 gap-2 overflow-x-auto [scrollbar-width:none] tablet:w-[68px] tablet:flex-col tablet:gap-3 tablet:overflow-visible" aria-label="Fotos del producto">
      {galeria.map((g, i) => (
        <li key={g.thumb}>
          <button
            onClick={() => setActive(i)}
            aria-label={`Ver foto ${i + 1} de ${galeria.length}`}
            aria-current={i === active}
            className={`block size-14 cursor-pointer tablet:size-[68px] overflow-hidden rounded-xl -outline-offset-2 tablet:outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent ${
              i === active ? 'border-2 border-white' : 'border border-[#ffffff29]'
            }`}
          >
            <img src={g.thumb} alt="" className="size-full object-cover" />
          </button>
        </li>
      ))}
    </ul>
  )
  const sobre = d?.sobre && (
  <div className={`flex flex-col items-start gap-2 desktop:mt-[26px] ${galeria.length > 1 ? 'desktop:ml-[84px]' : ''}`}>
    <h2 className="text-[16px] font-semibold leading-5 text-white">{d.sobre.titulo}</h2>
    <p className="text-[14px] leading-[21px] text-[#adb8c7]">{d.sobre.texto}</p>
    <Button
      variant="tertiary"
      size="xs"
      onClick={() => document.getElementById('conoce-producto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
    >
      Ver descripción completa
    </Button>
  </div>
          )

  return (
    <section aria-label="Producto y compra" className="mx-auto max-w-[1440px] px-canva pb-10 pt-4 desktop:pb-24 desktop:pt-6">
      <div className="flex flex-col items-start gap-2 tablet:h-[26px] tablet:flex-row tablet:items-center tablet:justify-between">
        <Breadcrumb>
          <BreadcrumbItem href="#">Inicio</BreadcrumbItem>
          <BreadcrumbItem>{d?.categoria ?? p.category}</BreadcrumbItem>
          <BreadcrumbItem current truncate>{d?.crumb ?? shortName[p.id] ?? p.name}</BreadcrumbItem>
        </Breadcrumb>
        <div className="flex items-center gap-2.5">
          <span className="text-[12px] font-medium leading-5 text-[#b8c2d1]">
  Vendido por {tienda.name}{tienda.oficial ? ' · Tienda oficial' : ''}
          </span>
          <NumberRating value={tienda.rating} />
        </div>
      </div>

      <div className="mt-4 grid gap-6 tablet:mt-6 desktop:grid-cols-[756fr_532fr] desktop:gap-10">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-col gap-3 tablet:flex-row tablet:gap-4">
  {tablet && riel}
  <Card
    variant="photo"
    contrast="on-canva"
    interactive
    src={galeria[active].foto}
    alt={p.name}
    veil={false}
    className="!h-[344px] !w-full min-w-0 tablet:!h-[540px] tablet:flex-1 wide:!h-[588px]"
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
          {desktop && sobre}
        </div>

        <div className="flex min-w-0 flex-col gap-[14px]">
          <div className="flex flex-wrap items-center gap-2.5">
  {discount > 0 && <Tag type="success" size="sm" iconLeft={false}>{`-${discount} %`}</Tag>}
  <StarRating readOnly size="sm" value={Math.round(p.rating)} label={`${rating(p.rating)} de 5 estrellas`} />
  <span className="text-[12px] font-medium leading-5 text-[#c2ccdb]">{conteo}</span>
          </div>
          <h1 className="text-[24px] font-medium leading-8 tablet:text-[26px] tracking-[-0.01em] text-white">{p.name}</h1>
          <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 min-[90rem]:h-14">
  <div className="flex flex-col gap-1.5">
    <div className="flex flex-wrap items-center gap-x-3">
      <span className="text-[24px] font-bold leading-[32px] tablet:text-[32px] tablet:leading-[41px] text-white">{formatCOP(price)}</span>
      {p.oldPrice && <span className="text-[14px] leading-5 text-[#8f99a8] line-through">Antes {formatCOP(p.oldPrice)}</span>}
    </div>
    <span className="text-[12px] leading-5 text-[#a3adbd]">{d?.oferta ?? 'IVA incluido'}</span>
  </div>
  <div className="w-40">
    <NumberPicker aria-label="Cantidad" value={qty} min={1} max={maxQty} onValueChange={(v) => setQty(v ?? 1)} fullWidth />
  </div>
          </div>

          {d?.datosClave && (
  <div className="flex items-start gap-3 tablet:gap-5">
    {d.datosClave.map((k, i) => (
      <div key={k.valor} className="flex min-w-0 items-start gap-3 tablet:gap-5">
        {i > 0 && <div className="h-[34px] w-px shrink-0 bg-white/[.14]" />}
        <div className="flex flex-col gap-0.5">
          <span className="text-[14px] font-semibold leading-5 text-white tablet:text-[16px]">{k.valor}</span>
          <span className="text-[11px] leading-4 text-[#a3adbd] tablet:leading-5">{k.etiqueta}</span>
        </div>
      </div>
    ))}
  </div>
          )}

          {(d?.kits || d?.colores) && line}
          {d?.kits && (
  <div className="flex flex-col gap-2">
    <span id="kit-label" className="text-[12px] font-medium leading-5 text-[#b8c2d1]">{d.kitLabel ?? 'Kit'}</span>
    <ChipGroup aria-label={d.kitLabel ?? 'Kit'} selectionMode="single" value={kit ? [kit] : []} onValueChange={(v) => v[0] && setKit(v[0])}>
      {d.kits.map((k) => (
        <Chip key={k.id} value={k.id} icon={false}>{k.price != null ? `${k.label} · ${formatCOP(k.price)}` : k.label}</Chip>
      ))}
    </ChipGroup>
  </div>
          )}
          {d?.colores && (
  <div className="flex flex-col gap-2">
    <span className="text-[12px] font-medium leading-5 text-[#b8c2d1]">{d.colorLabel ?? 'Color'}</span>
    <ChipGroup aria-label={d.colorLabel ?? 'Color'} selectionMode="single" value={color ? [color] : []} onValueChange={(v) => v[0] && setColor(v[0])}>
      {d.colores.map((c) => (
        <Chip key={c.id} value={c.id} icon={false}>{c.label}</Chip>
      ))}
    </ChipGroup>
  </div>
          )}
          {d?.stock != null && <p className="text-[12px] font-medium leading-5 text-[#73d9a6]">Stock inmediato · {d.stock} unidades disponibles</p>}

          <div className="flex flex-col gap-2.5 tablet:flex-row">
  <Button
    className="min-w-0 tablet:flex-1"
    onClick={() => {
      add(p, qty)
      setOpen(true)
    }}
  >
    Comprar ahora
  </Button>
  <Button id="ficha-agregar" variant="secondary" className="min-w-0 tablet:flex-1" onClick={() => add(p, qty)}>Agregar al carrito</Button>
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
  <Button variant="tertiary" size="xs" className="shrink-0" onClick={() => notify('Pronto podrás ver las políticas de la tienda')}>Ver políticas</Button>
          </div>
        </div>
        {!desktop && sobre}
      </div>
    </section>
  )
}
