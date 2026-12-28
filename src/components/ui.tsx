import type { ReactNode } from 'react'

/** Título de sección de la ficha de producto: el mismo tamaño en todas. */
export function TituloFicha({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <h2 id={id} className={`titulo-seccion text-ink ${className}`}>
      {children}
    </h2>
  )
}
