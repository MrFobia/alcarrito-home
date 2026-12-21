import { Button } from 'antonia-bookcase'

/** Encabezado de sección de Figma: título de 36/44 (con eyebrow de 12/20 encima) y el enlace terciario a la derecha. */
export function SectionHeader({ eyebrow, title, link, compact }: { eyebrow?: string; title: string; link: string; compact?: boolean }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="flex flex-col gap-[6px]">
        {eyebrow && <span className="text-[12px] font-normal leading-5 text-body">{eyebrow}</span>}
        <h2 className="text-[34px] font-medium leading-[42px] tracking-[-0.5px] md:text-[36px] md:leading-[44px]">{title}</h2>
      </div>
      <div className={`flex items-center ${compact ? 'h-8' : 'h-12'}`}>
        <Button variant="tertiary" size={compact ? 'xs' : 'sm'} href="#">{link}</Button>
      </div>
    </div>
  )
}
