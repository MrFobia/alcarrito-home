import type { ReactNode } from 'react'
import { Button } from 'antonia-bookcase'

/** Encabezado de sección de Figma: título de 36/44 y el enlace terciario a la derecha. */
export function SectionHeader({ title, link, compact }: { title: string; link: string; compact?: boolean }) {
  return (
    <div className="flex flex-col items-start gap-1 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-6">
      <h2 className="text-[24px] font-medium leading-[32px] tracking-[-0.3px] tablet:text-[32px] tablet:leading-[36px] tablet:tracking-[-0.5px] desktop:text-[36px] desktop:leading-[44px]">{title}</h2>
      <div className={`flex shrink-0 items-center ${compact ? 'tablet:h-8' : 'tablet:h-12'}`}>
        <Button variant="tertiary" size={compact ? 'xs' : 'sm'} href="#">{link}</Button>
      </div>
    </div>
  )
}

/** Título de sección de la ficha de producto: el mismo tamaño en todas. */
export function TituloFicha({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <h2 id={id} className={`text-[24px] font-medium leading-[32px] tracking-[-0.01em] text-white tablet:text-[30px] tablet:leading-[39px] ${className}`}>
      {children}
    </h2>
  )
}
