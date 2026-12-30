import { useState, type ReactNode } from 'react'

/**
 * Entra suave cuando cambia `valor`, nunca en la primera carga. La `key` vive por dentro: si el padre es una región
 * aria-live, la región se conserva y el lector de pantalla oye el dato una sola vez.
 */
export function Cambia({ valor, children }: { valor: string | number; children: ReactNode }) {
  const [visto, setVisto] = useState({ valor, veces: 0 })
  if (visto.valor !== valor) setVisto({ valor, veces: visto.veces + 1 })
  return (
    <span key={visto.veces} className={visto.veces ? 'mov-cambia inline-block' : 'inline-block'}>
      {children}
    </span>
  )
}
