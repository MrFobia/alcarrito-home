import { searchable, universes, type Category, type Product } from './catalog'
import { tiendaDe } from './ficha/productos'

/** Palabras con las que la gente busca cada producto y que no están en su nombre. */
const alias: Record<string, string> = {
  studio: 'audífonos auriculares diadema bluetooth',
  parlante: 'bocina altavoz bluetooth',
  parlanteAtelier: 'bocina altavoz bluetooth',
  libreta: 'cuaderno agenda papelería',
  termo: 'botella vaso',
  tenis: 'zapatos zapatillas calzado',
  lampara: 'luz iluminación hogar',
  difusor: 'aroma ambientador hogar',
  sd64: 'memoria cámara',
  sdUhs: 'memoria cámara',
  bolsoDV: 'maleta estuche cámara',
  bolsoCompacto: 'maleta estuche cámara',
  kitBaterias: 'pilas cargador cámara',
}

export const POPULARES = ['Audífonos', 'Cámaras', 'Termos', 'Lámparas', 'Relojes']

/** Categorías que hoy tienen productos: filtrar por una vacía sería un callejón sin salida. */
export const categorias = universes.filter((u) => searchable.some((p) => p.category === u.category))
export const nombreCategoria = (c?: Category) => universes.find((u) => u.category === c)?.name

const simple = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const VACIAS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'para', 'con', 'y', 'en', 'un', 'una'])
const palabras = (t: string) => (simple(t).match(/[a-z0-9]+/g) ?? []).filter((w) => !VACIAS.has(w))
/** «cámaras» y «relojes» encuentran «cámara» y «reloj». */
const raiz = (w: string) => (w.length > 5 && /[^aeiou]es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)

/** true si las palabras difieren en una sola letra (de más, de menos o cambiada). */
function casiIgual(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)
}

const indice = searchable.map((p) => ({
  p,
  nombre: palabras(p.name),
  todo: palabras([p.name, p.meta, nombreCategoria(p.category), p.category, tiendaDe(p).name, alias[p.id]].join(' ')),
}))

/** Productos que cumplen todas las palabras, sin importar tildes ni plurales; primero los que las tienen en el nombre. */
export function buscar(texto: string, categoria?: Category): Product[] {
  const base = indice.filter((x) => !categoria || x.p.category === categoria)
  const qs = palabras(texto).map(raiz)
  if (!qs.length) return texto.trim() ? [] : base.map((x) => x.p)
  const tiene = (ws: string[], q: string) => ws.some((w) => w.startsWith(q))
  const exactos = base.filter((x) => qs.every((q) => tiene(x.todo, q)))
  // Solo si no hay nada exacto se aceptan errores de una letra: «camra» encuentra «cámara».
  const parecido = (ws: string[], q: string) => tiene(ws, q) || (q.length > 3 && ws.some((w) => casiIgual(q, raiz(w))))
  const cumple = exactos.length ? tiene : parecido
  const lista = exactos.length ? exactos : base.filter((x) => qs.every((q) => parecido(x.todo, q)))
  const enNombre = (x: (typeof base)[number]) => (qs.every((q) => cumple(x.nombre, q)) ? 0 : 1)
  return [...lista].sort((a, b) => enNombre(a) - enNombre(b)).map((x) => x.p)
}

/** Categorías cuyo nombre empieza por lo escrito. */
export const buscarCategorias = (texto: string) => {
  const qs = palabras(texto)
  return qs.length ? categorias.filter((c) => qs.every((q) => palabras(`${c.name} ${c.category}`).some((w) => w.startsWith(q)))) : []
}
