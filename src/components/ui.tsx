import type { ReactNode } from 'react'

/** Título de sección de la ficha de producto: el mismo tamaño en todas. */
export function TituloFicha({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <h2 id={id} className={`text-[24px] font-medium leading-[32px] tracking-[-0.01em] text-white tablet:text-[30px] tablet:leading-[39px] ${className}`}>
      {children}
    </h2>
  )
}
