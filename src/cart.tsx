import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Product } from './data/catalog'

type Line = { product: Product; qty: number }
type Cart = {
  lines: Line[]
  count: number
  total: number
  open: boolean
  toast: string | null
  bump: number
  setOpen: (v: boolean) => void
  notify: (msg: string) => void
  add: (p: Product, qty?: number) => void
  setQty: (id: string, qty: number) => void
  favorites: Set<string>
  toggleFav: (id: string) => void
}

const Ctx = createContext<Cart | null>(null)

export function CartProvider({ initial, children }: { initial: Line[]; children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(initial)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [bump, setBump] = useState(0)
  const [favorites, setFavs] = useState<Set<string>>(new Set())
  const timer = useRef<number | undefined>(undefined)

  const notify = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const add = useCallback((p: Product, qty = 1) => {
    setLines((ls) => {
      const found = ls.find((l) => l.product.id === p.id)
      if (found) return ls.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + qty } : l))
      return [...ls, { product: p, qty }]
    })
    setBump((b) => b + 1)
    notify(`${p.name} quedó en tu carrito`)
  }, [notify])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.product.id !== id) : ls.map((l) => (l.product.id === id ? { ...l, qty } : l))))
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
    return { lines, count, total, open, toast, bump, setOpen, notify, add, setQty, favorites, toggleFav }
  }, [lines, open, toast, bump, notify, add, setQty, favorites, toggleFav])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart fuera de CartProvider')
  return c
}
