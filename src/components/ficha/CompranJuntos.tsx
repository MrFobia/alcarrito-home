import { Fragment, useState, type CSSProperties } from 'react'
import { Button, Card } from 'antonia-bookcase'
import { allProducts, formatCOP, type Product } from '../../data/catalog'
import { comboDe } from '../../data/ficha/combo'
import { useCart } from '../../cart'
import { goToProduct, productHref } from '../../router'
import type { Seleccion } from './useSeleccion'
import { shortName, tiendaDe } from '../../data/ficha/productos'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'
import { Cambia } from './Cambia'

/** Sección 04 · Se compran juntos (Figma 3307:2375). Cards con selección, «+» entre ellas y card de total. */
export function CompranJuntos({ product, seleccion }: { product: Product; seleccion: Seleccion }) {
  const ref = useReveal<HTMLElement>()
  const { add, confirm } = useCart()
  const combo = comboDe(product)
  const items = combo.items.flatMap((it) => {
    const p = allProducts[it.id]
    if (!p) return []
    // Este producto va con la variante que se eligió arriba.
    if (it.id === product.id) return [{ ...it, price: seleccion.price, product: seleccion.producto, label: it.label ?? shortName[p.id] ?? p.name }]
    return [{ ...it, product: p, label: it.label ?? shortName[p.id] ?? p.name }]
  })
  // Llegan marcados los accesorios que cuestan menos que el producto; lo más caro lo suma la persona.
  const [marcados, setMarcados] = useState<Set<string>>(() => new Set(items.filter((i) => i.id === product.id || i.price <= product.price).map((i) => i.id)))

  const sel = items.filter((i) => marcados.has(i.id))
  const n = sel.length
  const total = sel.reduce((a, i) => a + i.price, 0)
  const normal = sel.reduce((a, i) => a + i.product.price, 0)
  const ahorro = normal - total

  const toggle = (id: string, on: boolean) =>
    setMarcados((s) => {
      const next = new Set(s)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })

  const agregar = () => {
    if (!n || (marcados.has(product.id) && !seleccion.validar())) return
    sel.forEach((i) => add({ ...i.product, price: i.price }, 1))
    confirm(sel.map((i) => i.product))
  }

  const mismaTienda = sel.every((i) => tiendaDe(i.product) === tiendaDe(product))
  const cantidad = n === 1 ? '1 producto' : `${n} productos`

  return (
    <section ref={ref} className="reveal px-canva pb-10 pt-6 desktop:pb-14" aria-labelledby="ficha-juntos-titulo">
      <TituloFicha id="ficha-juntos-titulo">Se compran juntos</TituloFicha>

      <div className="mt-5 flex flex-col gap-5 tablet:mt-6 wide:grid wide:grid-cols-[921fr_379fr] wide:items-center wide:gap-8">
        <div className="grid min-w-0 grid-cols-2 gap-3 tablet:flex tablet:items-center">
          {items.map((it, idx) => {
            const esEste = idx === 0
            const ir = () => goToProduct(it.id)
            return (
              <Fragment key={it.id}>
                {idx > 0 && <span className="hidden w-3 text-[18px] font-light leading-6 text-apoyo tablet:block" aria-hidden="true">+</span>}
                {/* El input del Button corner mide 1×1: el anillo de foco se dibuja en el contenedor. */}
                <div className="ficha-combo relative min-w-0 rounded-[var(--ds-responsive-radius-container-on-canva)] outline-offset-2 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-focus tablet:flex-1 tablet:self-stretch">
                  <Card
                    variant="image"
                    contrast="on-canva"
                    src={it.product.image}
                    style={{ '--card-photo-h': '136px' } as CSSProperties}
                    selection="checkbox"
                    checked={marcados.has(it.id)}
                    onCheckedChange={(v) => toggle(it.id, v)}
                    selectionLabel={`Incluir ${it.label} en el combo`}
                    className={`h-full ${esEste ? '' : 'ficha-combo-enlace cursor-pointer'}`}
                    onClick={
                      esEste
                        ? undefined
                        : (e) => {
                            if (!(e.target as HTMLElement).closest('input,label,button,a')) ir()
                          }
                    }
                  >
                    <div className="flex w-full flex-col gap-0.5">
                      {esEste ? (
                        <span className="line-clamp-2 text-[14px] font-semibold leading-5 text-ink">{it.label}</span>
                      ) : (
                        <a href={productHref(it.id)} onClick={(e) => { e.preventDefault(); ir() }} className="line-clamp-2 text-[14px] font-semibold leading-5 text-ink no-underline hover:underline">
                          {it.label}
                        </a>
                      )}
                      <span className="text-[14px] font-light leading-5 text-body">{formatCOP(it.price)}</span>
                    </div>
                  </Card>
                </div>
              </Fragment>
            )
          })}
        </div>

        <Card variant="simple" contrast="on-canva">
        <div className="flex flex-col gap-3">
          <p className="text-[12px] font-semibold leading-5 text-sub">Total por {cantidad}</p>
          <p className="titulo-seccion text-ink" aria-live="polite"><Cambia valor={total}>{formatCOP(total)}</Cambia></p>
          {ahorro > 0 && <p className="text-[12px] font-semibold leading-4 text-apoyo"><Cambia valor={ahorro}>Ahorras {formatCOP(ahorro)} frente a comprarlos por separado.</Cambia></p>}
          {n > 1 && mismaTienda && <p className="text-[12px] font-light leading-4 text-apoyo">Los vende {tiendaDe(product).name}: llegan en un solo paquete con Inter Rapidísimo.</p>}
          <Button variant="secondary" fullWidth disabled={!n} onClick={agregar}>
            {n === 0 ? 'Elige un producto' : n === 1 ? 'Agregar al carrito' : `Agregar los ${n} al carrito`}
          </Button>
        </div>
        </Card>
      </div>
    </section>
  )
}
