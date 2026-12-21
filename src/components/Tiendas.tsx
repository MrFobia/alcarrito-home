import { Button, Icon, NumberRating } from 'antonia-bookcase'
import homie from '../assets/img/homie.jpg'
import mensajero from '../assets/img/store-mensajero.png'
import { stores } from '../data/catalog'
import { SectionHeader } from './ui'
import { useReveal } from './useReveal'

/** Sección 06 · Tiendas (Figma 3137:2854): 1 grande de 640×440 y 4 compactas sin caja en una cuadrícula de 2×2. */
export function Tiendas() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="tiendas" ref={ref} className="reveal mx-auto flex max-w-[1440px] scroll-mt-32 flex-col gap-7 px-14 pb-16 pt-16">
      <SectionHeader title="Tiendas con estándar verificado" link="Ver todas las tiendas" compact />
      <div className="flex gap-6">
        <div className="group relative h-[440px] w-[640px] shrink-0 overflow-hidden rounded-[24px]">
          <img src={homie} alt="" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="relative">
                <img src={mensajero} alt="" className="size-11 rounded-[10px] bg-black" />
                <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full bg-brand" />
              </span>
              <NumberRating value={4.9} />
            </div>
            <p className="text-[22px] font-medium leading-[30px]">Homie · Diseño &amp; Hogar</p>
            <p className="text-[16px] font-light leading-[22px] text-sub">
              Curaduría de mobiliario, iluminación y objetos de escritorio con envío nacional 24 h.
            </p>
            <div>
              <Button size="sm">Visitar tienda oficial</Button>
            </div>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[320px_320px] content-start gap-x-6 gap-y-[24px]">
          {stores.map((s) => (
            <div key={s.name} className="flex h-[186px] flex-col gap-4">
              <img src={s.avatar} alt="" className="size-[58px] rounded-full border border-white" />
              <div className="flex flex-col gap-2">
                <p className="text-[16px] font-medium leading-5">{s.name}</p>
                <p className="flex items-center gap-1 text-[12px] font-medium leading-4 text-link">
                  <Icon name="verify" size={12} /> Tienda oficial
                </p>
                <p className="text-[16px] font-light leading-[22px] text-body">{s.sub}</p>
                <div className="pt-1">
                  <Button variant="tertiary" size="xs" href="#">Ver tienda</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
