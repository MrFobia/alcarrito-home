import { useEffect, useRef } from 'react'

/**
 * Parallax de la foto: se desplaza con el scroll (hasta ±29 px) y sigue al puntero; las etiquetas de cristal se mueven
 * al revés para dar profundidad. La foto va a escala 1,15 para que nunca se vea el borde. Sin efecto con movimiento reducido.
 */
export function useParallax() {
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const tags = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const el = box.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let mx = 0
    let my = 0
    let raf = 0
    const draw = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.max(-0.8, Math.min(0.8, (r.top + r.height / 2 - innerHeight / 2) / innerHeight))
      if (img.current) img.current.style.transform = `translate3d(${mx * -16}px, ${p * -36 + my * -12}px, 0) scale(1.15)`
      tags.current.forEach((t) => (t.style.transform = `translate3d(${mx * 12}px, ${p * 14 + my * 10}px, 0)`))
    }
    const queue = () => (raf ||= requestAnimationFrame(draw))
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mx = (e.clientX - r.left) / r.width - 0.5
      my = (e.clientY - r.top) / r.height - 0.5
      queue()
    }
    const leave = () => {
      mx = my = 0
      queue()
    }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  const tag = (i: number) => (el: HTMLDivElement | null) => {
    if (el) tags.current[i] = el
  }
  return { box, img, tag }
}
