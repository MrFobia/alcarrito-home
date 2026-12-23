/** Comparte con el menú del sistema; si el navegador no lo tiene, copia el enlace y avisa en el dock. */
export async function compartir(data: { title: string; text: string }, notify: (msg: string) => void) {
  const url = window.location.href
  try {
    if (navigator.share) await navigator.share({ ...data, url })
    else {
      await navigator.clipboard.writeText(url)
      notify('Enlace copiado')
    }
  } catch (e) {
    // Cancelar el menú del sistema no es un error; lo demás sí se avisa.
    if (!(e instanceof DOMException && e.name === 'AbortError')) notify('No se pudo compartir. Copia el enlace desde la barra del navegador')
  }
}

export const compartirCarrito = (count: number, notify: (msg: string) => void) =>
  compartir({ title: 'AlCarrito', text: `${count} ${count === 1 ? 'artículo' : 'artículos'} en mi carrito de AlCarrito` }, notify)
