import { useState } from 'react'
import { Button, NumberPicker, NumberRating, Tag } from 'antonia-bookcase'
import { formatCOP, products } from '../data/catalog'
import { useCart } from '../cart'
import { useReveal } from './useReveal'
import { useParallax } from './useParallax'

const p = products.studio
const specs = [
  ['Driver', '40 mm titanio'],
  ['Conectividad', 'Bluetooth 5.3'],
  ['Peso', '248 g'],
]

/** Sección 04 · Escena comprable (Figma 3136:2723): foto de 720×520, ficha técnica sin cajas y compra. */
export function Destacado() {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const ref = useReveal<HTMLElement>()
  const { box, img, tag } = useParallax()

  return (
    <section id="destacado" ref={ref} className="reveal mx-auto flex h-[600px] max-w-[1440px] scroll-mt-32 items-center gap-12 px-14">
      <div ref={box} className="relative h-[520px] w-[720px] shrink-0 overflow-hidden rounded-[24px] bg-[#e9e9e9]">
        <img ref={img} src={p.image} alt={p.name} className="absolute inset-0 size-full object-cover transition-transform duration-200 ease-out will-change-transform" />
        <div ref={tag(0)} className="glass-sm absolute left-6 top-6 w-[216px] rounded-2xl px-4 py-[15px] transition-transform duration-200 ease-out">
          <p className="text-[11px] font-medium leading-5 text-sub">ACÚSTICA</p>
          <p className="text-[16px] font-semibold leading-5">ANC Adaptativa 42 dB</p>
        </div>
        <div ref={tag(1)} className="glass-sm absolute bottom-6 right-6 w-[216px] rounded-2xl px-4 py-[15px] transition-transform duration-200 ease-out">
          <p className="text-[11px] font-medium leading-5 text-sub">AUTONOMÍA</p>
          <p className="text-[16px] font-semibold leading-5">40 h batería USB-C</p>
        </div>
      </div>

      <div className="flex w-[560px] flex-col gap-5">
        <div className="flex items-center gap-3">
          <Tag type="info" size="sm" iconLeft={false}>Producto destacado</Tag>
          <NumberRating value={p.rating} />
        </div>
        <h2 className="text-[38px] font-medium leading-[44px] tracking-[-0.6px]">{p.name}</h2>
        <p className="text-[16px] font-normal leading-[22px] text-sub">
          Audio de estudio inalámbrico con cancelación activa adaptativa, diadema en aluminio anodizado y estuche rígido de viaje.
        </p>
        <hr className="border-line" />
        <div className="flex gap-5 pb-1">
          {specs.map(([k, v]) => (
            <div key={k} className="w-[173px]">
              <p className="text-[12px] leading-4 text-spec">{k}</p>
              <p className="mt-1 text-[16px] font-medium leading-6">{v}</p>
            </div>
          ))}
        </div>
        <hr className="border-line" />
        <div className="flex h-12 items-center justify-between">
          <p className="text-[32px] font-medium leading-[38px]">{formatCOP(p.price * qty)}</p>
          <NumberPicker size="md" aria-label="Cantidad" min={1} value={qty} onValueChange={(v) => setQty(v ?? 1)} decrementLabel="Menos" incrementLabel="Más" className="w-[168px]" />
        </div>
        <div className="flex gap-3">
          <Button onClick={() => add(p, qty)}>Agregar al carrito</Button>
          <Button variant="secondary">Ver en 3D</Button>
        </div>
      </div>
    </section>
  )
}
