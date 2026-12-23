/** Baja o sube hasta una sección; sin animación si la persona pidió movimiento reducido. */
export function irA(id: string, block: ScrollLogicalPosition = 'start') {
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  document.getElementById(id)?.scrollIntoView({ behavior, block })
}
