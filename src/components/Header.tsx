import { useEffect, useRef, useState } from 'react'
import { Avatar, Badge, Icon, NotificationBell, type IconName } from 'antonia-bookcase'
import logo from '../assets/img/logo-alcarrito.svg'
import { formatCOP, searchable, universes } from '../data/catalog'
import { useCart } from '../cart'
import { productHref } from '../router'

function useClickOutside(onOut: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOut()
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [onOut])
  return ref
}

function SearchBox() {
  const { add } = useCart()
  const [q, setQ] = useState('')
  const [focus, setFocus] = useState(false)
  const ref = useClickOutside(() => setFocus(false))
  const term = q.trim().toLowerCase()
  const results = term ? searchable.filter((p) => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)) : searchable.slice(0, 4)

  return (
    <div ref={ref} className="relative flex-1">
      <label className={`flex h-12 items-center gap-2 rounded-xl border px-4 transition ${focus ? 'border-accent bg-card' : 'border-field hover:border-nav'}`}>
        <Icon name="search" size={16} className="text-label" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          placeholder="Busca productos, marcas o tiendas"
          className="h-full flex-1 bg-transparent text-[14px] font-light text-label placeholder:text-nav focus:outline-none"
        />
      </label>
      {focus && (
        <div className="animate-fade-up absolute inset-x-0 top-[56px] z-50 overflow-hidden rounded-2xl border border-line bg-card p-2 shadow-[0_24px_48px_#00000080]">
          <p className="px-3 pb-2 pt-2 text-[12px] text-spec">{term ? `${results.length} resultados para “${q}”` : 'Sugerencias para ti'}</p>
          {results.length === 0 && <p className="px-3 pb-3 text-[14px] font-light text-body">No encontramos productos con ese nombre.</p>}
          {results.map((p) => (
            <div key={p.id} className="group flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white/5">
              {/* El nombre lleva a la ficha; «Agregar» sigue agregando sin salir del buscador. */}
              <a href={productHref(p.id)} onClick={() => setFocus(false)} className="flex min-w-0 flex-1 items-center gap-3">
                <img src={p.image} alt="" className="size-11 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-normal">{p.name}</p>
                  <p className="text-[12px] text-sub">{formatCOP(p.price)} · {p.category}</p>
                </div>
              </a>
              <button
                onClick={() => add(p)}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-nav px-3 text-[12px] font-semibold opacity-70 transition group-hover:opacity-100 hover:bg-ink hover:text-ink-btn"
              >
                <Icon name="add" size={14} /> Agregar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Profile() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(() => setOpen(false))
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label="Mi cuenta" aria-haspopup="menu" aria-expanded={open} className="cursor-pointer rounded-full transition hover:ring-4 hover:ring-accent/30">
        <Avatar variant="initials" size="md" name="Harold García" />
      </button>
      {open && (
        <div className="animate-fade-up absolute right-0 top-[60px] z-50 w-[280px] rounded-2xl border border-line bg-card p-2 shadow-[0_24px_48px_#00000080]">
          <div className="border-b border-line px-3 pb-3 pt-2">
            <p className="text-[16px] font-medium">Harold García</p>
            <p className="text-[12px] text-sub">harold.garcia@email.com</p>
          </div>
          {([
            ['user', 'Mi perfil'],
            ['box', 'Mis pedidos'],
            ['setting', 'Configuración'],
          ] as [IconName, string][]).map(([icon, label]) => (
            <a key={label} href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-light text-body hover:bg-white/5">
              <Icon name={icon} size={16} /> {label}
            </a>
          ))}
          <a href="#" className="mt-1 flex items-center gap-3 rounded-xl border-t border-line px-3 py-3 text-[14px] font-light text-body hover:bg-white/5">
            <Icon name="logout2" size={16} /> Cerrar sesión
          </a>
        </div>
      )}
    </div>
  )
}

function Categories() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(() => setOpen(false))
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex cursor-pointer items-center gap-1 text-[14px] font-light text-nav transition hover:text-ink">
        Categorías {open ? <Icon name="chevron-up" size={16} /> : <Icon name="chevron-down" size={16} />}
      </button>
      {open && (
        <div className="animate-fade-up absolute left-0 top-9 z-50 grid w-[560px] grid-cols-5 gap-3 rounded-2xl border border-line bg-card p-4 shadow-[0_24px_48px_#00000080]">
          {universes.map((u) => (
            <a key={u.name} href="#universos" onClick={() => setOpen(false)} className="group flex flex-col gap-2">
              <span className="overflow-hidden rounded-xl">
                <img src={u.image} alt="" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
              </span>
              <span className="text-[12px] text-body group-hover:text-ink">{u.name}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export function Header() {
  const { count, setOpen, bump } = useCart()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled ? 'border-b border-line/60 bg-black/80 backdrop-blur-xl' : 'bg-black'}`}>
      <div className="mx-auto flex h-24 max-w-[1440px] items-center gap-4 px-14">
        <a href="#" aria-label="AlCarrito" className="shrink-0">
          <img src={logo} alt="AlCarrito" width={86} height={42} />
        </a>
        <SearchBox />
        <div className="flex items-center gap-4">
          <Profile />
          <div className="flex items-center gap-2">
          <NotificationBell size="sm" />
          <button onClick={() => setOpen(true)} aria-label="Carrito" className="relative grid size-12 cursor-pointer place-items-center rounded-full border border-nav text-ink transition hover:border-nav hover:bg-card">
            <Icon name="shopping-cart" size={20} />
            {count > 0 && (
              <Badge key={bump} type="number" className="animate-pop absolute -right-1 -top-1">
                {count}
              </Badge>
            )}
          </button>
          </div>
        </div>
      </div>
      <nav className={`mx-auto flex max-w-[1440px] items-center justify-between overflow-visible px-14 transition-all duration-300 ${scrolled ? 'h-0 opacity-0 pointer-events-none' : 'h-12 opacity-100'}`}>
        <div className="flex items-center gap-6">
          <Categories />
          {['Ofertas', 'Tiendas', 'Lo más vendido', 'Regalos para mamá'].map((l) => (
            <a key={l} href={l === 'Tiendas' ? '#tiendas' : '#'} className="text-[14px] font-light text-nav transition hover:text-ink">
              {l}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <button className="flex cursor-pointer items-center gap-1 text-[14px] font-light text-nav hover:text-ink">
            Enviar a Bogotá <Icon name="chevron-down" size={16} />
          </button>
          <a href="#" className="text-[14px] font-light text-nav hover:text-ink">Vender</a>
          <button aria-label="Cambiar tema" className="grid size-8 cursor-pointer place-items-center rounded-full border border-nav text-nav hover:text-ink">
            <Icon name="sun" size={16} />
          </button>
        </div>
      </nav>
    </header>
  )
}
