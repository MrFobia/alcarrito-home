import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { lineKey, type Product } from './data/catalog'
import { shortName } from './data/ficha/productos'

type Line = { product: Product; qty: number }
/** Aviso que se muestra dentro del dock flotante. Con `images` es la confirmación de lo que se agregó al carrito. */
export type Notice = { id: number; title: string; detail?: string; images?: string[] }
type Cart = {
  lines: Line[]
  count: number
  total: number
  open: boolean
  notice: Notice | null
  /** false mientras el aviso se retira. */
  noticeOn: boolean
  bump: number
  setOpen: (v: boolean) => void
  notify: (msg: string) => void
  /** Confirma en el dock lo agregado; `add` ya lo llama, solo hace falta al agregar varios productos a la vez. */
  confirm: (products: Product[], qty?: number) => void
  add: (p: Product, qty?: number) => void
  /** `key` es el `lineKey` de la línea. */
  setQty: (key: string, qty: number) => void
  favorites: Set<string>
  toggleFav: (id: string) => void
}

const Ctx = createContext<Cart | null>(null)

export function CartProvider({ initial, children }: { initial: Line[]; children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(initial)
  const [open, setOpen] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [noticeOn, setNoticeOn] = useState(false)
  const [bump, setBump] = useState(0)
  const [favorites, setFavs] = useState<Set<string>>(new Set())
  const timers = useRef<number[]>([])
  const noticeId = useRef(0)

  const announce = useCallback((n: Omit<Notice, 'id'>) => {
    timers.current.forEach(window.clearTimeout)
    setNotice({ ...n, id: ++noticeId.current })
    setNoticeOn(true)
    timers.current = [window.setTimeout(() => setNoticeOn(false), 2200), window.setTimeout(() => setNotice(null), 2600)]
  }, [])

  const notify = useCallback((msg: string) => announce({ title: msg }), [announce])

  const confirm = useCallback((ps: Product[], qty = 1) => {
    const varios = ps.length > 1
    announce({
      title: varios ? `${ps.length} productos` : (shortName[ps[0].id] ?? ps[0].name),
      detail: varios ? 'quedaron en tu carrito' : qty > 1 ? `${qty} unidades quedaron en tu carrito` : 'quedó en tu carrito',
      images: ps.map((p) => p.image),
    })
  }, [announce])

  const add = useCallback((p: Product, qty = 1) => {
    setLines((ls) => {
      const key = lineKey(p)
      const found = ls.find((l) => lineKey(l.product) === key)
      if (found) return ls.map((l) => (lineKey(l.product) === key ? { ...l, qty: l.qty + qty } : l))
      return [...ls, { product: p, qty }]
    })
    setBump((b) => b + 1)
    confirm([p], qty)
  }, [confirm])

  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => lineKey(l.product) !== key) : ls.map((l) => (lineKey(l.product) === key ? { ...l, qty } : l))))
  }, [])

  const toggleFav = useCallback((id: string) => {
    setFavs((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }, [])

  const value = useMemo(() => {
    const count = lines.reduce((a, l) => a + l.qty, 0)
    const total = lines.reduce((a, l) => a + l.qty * l.product.price, 0)
    return { lines, count, total, open, notice, noticeOn, bump, setOpen, notify, confirm, add, setQty, favorites, toggleFav }
  }, [lines, open, notice, noticeOn, bump, notify, confirm, add, setQty, favorites, toggleFav])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart fuera de CartProvider')
  return c
}
