import { Fragment, useState } from 'react'
import { Button, Card } from 'antonia-bookcase'
import { allProducts, formatCOP, type Product } from '../../data/catalog'
import { comboDe } from '../../data/ficha/combo'
import { useCart } from '../../cart'
import { goToProduct, productHref } from '../../router'
import { useReveal } from '../useReveal'

/** Sección 04 · Se compran juntos (Figma 3307:2375). Cards con selección, «+» entre ellas y card de total. */
export function CompranJuntos({ product }: { product: Product }) {
  // key: al cambiar de producto se reinicia el estado (selección, filtros, preguntas nuevas).
  return <CompranJuntosInterno key={product.id} product={product} />
}

function CompranJuntosInterno({ product }: { product: Product }) {
  const ref = useReveal<HTMLElement>()
  const { add, confirm } = useCart()
  const combo = comboDe(product)
  const items = combo.items.flatMap((it) => {
    const p = allProducts[it.id]
    return p ? [{ ...it, product: p, label: it.label ?? p.name }] : []
  })
  const [marcados, setMarcados] = useState<Set<string>>(() => new Set(items.map((i) => i.id)))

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
    if (!n) return
    sel.forEach((i) => add({ ...i.product, price: i.price }, 1))
    confirm(sel.map((i) => i.product))
  }

  const cantidad = n === 1 ? '1 producto' : `${n} productos`

  return (
    <section ref={ref} className="reveal mx-auto max-w-[1440px] px-canva pb-10 pt-6 desktop:pb-[52px]" aria-labelledby="ficha-juntos-titulo">
      <div className="flex flex-col items-start gap-1 tablet:flex-row tablet:items-end tablet:justify-between">
        <div className="flex flex-col gap-[6px]">
          <span className="text-[11px] font-semibold leading-5 tracking-[0.1em] text-[#9ca3af]">COMPLETA TU KIT</span>
          <h2 id="ficha-juntos-titulo" className="text-[24px] font-medium leading-[32px] tablet:text-[30px] tablet:leading-[39px] tracking-[-0.01em] text-white">Se compran juntos</h2>
        </div>
        <p className="text-[12px] font-medium leading-5 text-[#adb8c7]" aria-live="polite">
          {n === 1 ? '1 producto seleccionado' : `${n} productos seleccionados`} · Envío unificado gratis
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-5 tablet:mt-8 wide:grid wide:grid-cols-[921fr_379fr] wide:items-center wide:gap-7">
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
          <p className="text-[12px] font-medium leading-5 text-[#b8c2d1]">Precio total del combo ({cantidad})</p>
          <p className="text-[30px] font-bold leading-[39px] text-white" aria-live="polite">{formatCOP(total)}</p>
          {ahorro > 0 && <p className="text-[12px] font-medium leading-[18px] text-[#a8b2c2]">Ahorras {formatCOP(ahorro)} frente a comprarlos por separado.</p>}
          <p className="text-[12px] font-normal leading-[18px] text-[#a8b2c2]">Ahorra envío múltiple · Entrega en un solo paquete sellado Inter Rapidísimo.</p>
          <Button fullWidth disabled={!n} onClick={agregar}>
            {n === 1 ? 'Agregar 1 al carrito' : `Agregar los ${n} al carrito`}
          </Button>
        </div>
      </div>
    </section>
  )
}
