import { Fragment, useState } from 'react'
import { Button, Card } from 'antonia-bookcase'
import { allProducts, formatCOP, type Product } from '../../data/catalog'
import { comboDe } from '../../data/ficha/combo'
import { useCart } from '../../cart'
import { goToProduct, productHref } from '../../router'
import type { Seleccion } from './useSeleccion'
import { tiendaDe } from '../../data/ficha/productos'
import { TituloFicha } from '../ui'
import { useReveal } from '../useReveal'

/** Sección 04 · Se compran juntos (Figma 3307:2375). Cards con selección, «+» entre ellas y card de total. */
export function CompranJuntos({ product, seleccion }: { product: Product; seleccion: Seleccion }) {
  const ref = useReveal<HTMLElement>()
  const { add, confirm } = useCart()
  const combo = comboDe(product)
  const items = combo.items.flatMap((it) => {
    const p = allProducts[it.id]
    if (!p) return []
    // Este producto va con la variante que se eligió arriba.
    if (it.id === product.id) return [{ ...it, price: seleccion.price, product: seleccion.producto, label: it.label ?? p.name }]
    return [{ ...it, product: p, label: it.label ?? p.name }]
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
    <section ref={ref} className="reveal mx-auto max-w-[1440px] px-canva pb-10 pt-6 desktop:pb-[52px]" aria-labelledby="ficha-juntos-titulo">
      <TituloFicha id="ficha-juntos-titulo">Se compran juntos</TituloFicha>

      <div className="mt-5 flex flex-col gap-5 tablet:mt-7 wide:grid wide:grid-cols-[921fr_379fr] wide:items-center wide:gap-7">
        <div className="grid grid-cols-2 gap-3 tablet:flex tablet:items-center">
          {items.map((it, idx) => {
            const esEste = idx === 0
            const ir = () => goToProduct(it.id)
            return (
              <Fragment key={it.id}>
                {idx > 0 && <span className="hidden w-[11px] text-[18px] font-medium leading-6 text-[#949ead] tablet:block" aria-hidden="true">+</span>}
                <div className="relative h-[220px] min-w-0 tablet:h-[240px] tablet:flex-1">
                  <Card
                    variant="photo"
                    contrast="on-canva"
                    src={it.product.image}
                    veil={false}
                    selection="checkbox"
                    checked={marcados.has(it.id)}
                    onCheckedChange={(v) => toggle(it.id, v)}
                    selectionLabel={`Incluir ${it.label} en el combo`}
                    className={`!h-full !w-full ${esEste ? '' : 'cursor-pointer'}`}
                    onClick={
                      esEste
                        ? undefined
                        : (e) => {
                            if (!(e.target as HTMLElement).closest('input,label,button,a')) ir()
                          }
                    }
                  >
                    <div className="glass-sm flex w-full flex-col gap-[2px] rounded-2xl px-3 py-2">
                      {esEste ? (
                        <span className="truncate text-[13px] font-medium leading-5 text-[#fefefe]">{it.label}</span>
                      ) : (
                        <a href={productHref(it.id)} onClick={(e) => { e.preventDefault(); ir() }} className="truncate text-[13px] font-medium leading-5 text-[#fefefe] no-underline hover:underline">
                          {it.label}
                        </a>
                      )}
                      <span className="text-[13px] font-semibold leading-5 text-[#fefefe]">{formatCOP(it.price)}</span>
                    </div>
                  </Card>
                </div>
              </Fragment>
            )
          })}
        </div>

        <div className="glass-sm flex flex-col gap-3 rounded-[20px] p-oncard">
          <p className="text-[12px] font-medium leading-5 text-[#b8c2d1]">Total por {cantidad}</p>
          <p className="text-[30px] font-bold leading-[39px] text-white" aria-live="polite">{formatCOP(total)}</p>
          {ahorro > 0 && <p className="text-[12px] font-medium leading-[18px] text-[#a8b2c2]">Ahorras {formatCOP(ahorro)} frente a comprarlos por separado.</p>}
          {n > 1 && mismaTienda && <p className="text-[12px] font-normal leading-[18px] text-[#a8b2c2]">Los vende {tiendaDe(product).name}: llegan en un solo paquete con Inter Rapidísimo.</p>}
          <Button fullWidth disabled={!n} onClick={agregar}>
            {n === 0 ? 'Elige un producto' : n === 1 ? 'Agregar al carrito' : `Agregar los ${n} al carrito`}
          </Button>
        </div>
      </div>
    </section>
  )
}
