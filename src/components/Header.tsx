import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Avatar, Badge, DropdownMenuItem, DropdownMenuNavList, Icon, IconMenu, NotificationBell, type IconName } from 'antonia-bookcase'
import logo from '../assets/img/logo-alcarrito.svg'
import { universes } from '../data/catalog'
import { hrefCategoria } from '../data/home'
import { useCart } from '../cart'
import type { Route } from '../router'
import { Buscador } from './Buscador'
import { DESKTOP, TABLET, useMedia } from '../useMedia'
import { useBuscadorHero } from './useBuscadorHero'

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

function Profile({ size }: { size: 'sm' | 'md' }) {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(() => setOpen(false))
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label="Mi cuenta" aria-haspopup="menu" aria-expanded={open} className="cursor-pointer rounded-full transition hover:ring-4 hover:ring-accent/30">
        <Avatar variant="initials" size={size} name="Harold García" />
      </button>
      {open && (
        <div className="animate-fade-up absolute right-0 top-[calc(100%+12px)] z-50 w-[280px] rounded-2xl border border-line bg-card p-2 shadow-[0_24px_48px_#00000080]">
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
            <a key={u.name} href={hrefCategoria(u)} onClick={() => setOpen(false)} className="group flex flex-col gap-2">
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

const enlaces = ['Ofertas', 'Tiendas', 'Lo más vendido', 'Regalos para mamá']
const hrefDe = (l: string) => (l === 'Tiendas' ? '#tiendas' : '#')

/**
 * Menú de móvil y tablet: la hoja del Header mobile de CAOS (a todo el ancho bajo la barra) con lo que en escritorio va
 * en la segunda fila: categorías, accesos, ciudad de envío, vender y tema.
 */
function Menu({ id, onClose }: { id: string; onClose: () => void }) {
  const titulo = 'px-2 pb-1 text-[12px] font-medium leading-5 text-spec'
  return (
    <div id={id} className="absolute inset-x-0 top-full flex h-[calc(100dvh-100%)] flex-col gap-5 overflow-y-auto overscroll-contain bg-canvas px-canva pb-10 pt-4">
      <nav aria-label="Navegación principal" className="grid gap-5 tablet:grid-cols-2">
        <div>
          <p id={`${id}-cat`} className={titulo}>Categorías</p>
          <DropdownMenuNavList aria-labelledby={`${id}-cat`}>
            {universes.map((u) => (
              <DropdownMenuItem key={u.name} type="avatar" avatar={<Avatar variant="photo" size="xs" src={u.image} />} href={hrefCategoria(u)} className="min-h-11" onClick={onClose}>
                {u.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuNavList>
        </div>
        <div>
          <p id={`${id}-acc`} className={titulo}>Accesos</p>
          <DropdownMenuNavList aria-labelledby={`${id}-acc`}>
            {[...enlaces, 'Vender'].map((l) => (
              <DropdownMenuItem key={l} href={hrefDe(l)} className="min-h-11" onClick={onClose}>
                {l}
              </DropdownMenuItem>
            ))}
          </DropdownMenuNavList>
        </div>
      </nav>
      <div className="flex flex-col border-t border-line pt-3">
        <button type="button" className="flex min-h-11 cursor-pointer items-center justify-between px-2 text-[14px] text-body">
          Enviar a Bogotá <Icon name="chevron-right" size={16} />
        </button>
        <button type="button" className="flex min-h-11 cursor-pointer items-center justify-between px-2 text-[14px] text-body">
          Cambiar tema <Icon name="sun" size={16} />
        </button>
      </div>
    </div>
  )
}

/**
 * En el home el buscador arranca en el hero y la navegación ocupa su lugar en la barra; con el scroll el buscador sube y
 * la reemplaza. Con el carrito abierto la navegación se oculta, para no distraer de la compra. En las demás páginas el buscador está siempre en la barra y la navegación va en una segunda fila.
 */
export function Header({ route }: { route: Route }) {
  const home = route.page === 'home'
  // La ficha usa todo el ancho de la pantalla: el encabezado se alinea con ella.
  const ancho = route.page === 'producto' ? 'max-w-none' : 'max-w-[1440px]'
  const { count, open: enCarrito, setOpen, bump } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [buscando, setBuscando] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)
  const tablet = useMedia(TABLET)
  const desktop = useMedia(DESKTOP)
  const abierto = menu && !desktop
  // En celular el buscador abierto ocupa toda la pantalla.
  const pantalla = buscando && !tablet
  const { hueco, caja, fondo, nav } = useBuscadorHero(home, `${tablet}-${desktop}`)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Con el menú abierto la página no se desplaza; Escape lo cierra y devuelve el foco al botón.
  useEffect(() => {
    if (!abierto) return
    const html = document.documentElement
    const detras = document.querySelectorAll('main, footer')
    html.style.overflow = 'hidden'
    detras.forEach((e) => e.setAttribute('inert', ''))
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenu(false)
      boton.current?.focus()
    }
    window.addEventListener('keydown', esc)
    return () => {
      html.style.overflow = ''
      detras.forEach((e) => e.removeAttribute('inert'))
      window.removeEventListener('keydown', esc)
    }
  }, [abierto])

  useEffect(() => {
    if (!pantalla) return
    const html = document.documentElement
    html.style.overflow = 'hidden'
    return () => { html.style.overflow = '' }
  }, [pantalla])

  // Atrás del navegador con el buscador abierto: se cierra al cambiar de página.
  useEffect(() => {
    const on = () => setBuscando(false)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const enlacesNav = (
    <div className="flex items-center gap-4 wide:gap-6">
      <Categories />
      {enlaces.map((l) => (
        // En la barra del home, antes de 1280 px, no cabe el último enlace.
        <a key={l} href={hrefDe(l)} className={`whitespace-nowrap text-[14px] font-light text-nav transition hover:text-ink ${home && l === enlaces.at(-1) ? 'hidden wide:inline' : ''}`}>
          {l}
        </a>
      ))}
    </div>
  )
  const accesosNav = (
    <div className="flex items-center gap-4 wide:gap-6">
      <button className="flex cursor-pointer items-center gap-1 whitespace-nowrap text-[14px] font-light text-nav hover:text-ink">
        Enviar a Bogotá <Icon name="chevron-down" size={16} />
      </button>
      <a href="#" className="text-[14px] font-light text-nav hover:text-ink">Vender</a>
      <button aria-label="Cambiar tema" className="grid size-8 cursor-pointer place-items-center rounded-full border border-nav text-nav hover:text-ink">
        <Icon name="sun" size={16} />
      </button>
    </div>
  )

  const buscador = (
    <div ref={hueco} className="relative h-12 min-w-0 flex-1">
      {home && desktop && (
        <nav ref={nav} aria-label="Navegación principal" className={`absolute inset-0 flex items-center justify-between pl-4 pr-2 wide:pl-6 ${enCarrito ? 'invisible' : ''}`}>
          {enlacesNav}
          {accesosNav}
        </nav>
      )}
      {/* Con el menú abierto, el buscador del home no queda encima del menú. */}
      <div ref={caja} className={pantalla ? 'buscador-pantalla' : `mx-auto w-full tablet:max-w-[720px] ${home && abierto ? 'invisible' : ''}`}>
        <Buscador texto={route.page === 'buscar' ? route.q : undefined} categoria={route.page === 'buscar' ? route.cat : undefined} abierto={buscando} onAbierto={setBuscando} />
      </div>
    </div>
  )

  return (
    <>
    {/* Fuera del encabezado: su desenfoque limitaría el fondo a la barra. Queda sobre el dock y bajo el encabezado. */}
    {buscando && tablet && createPortal(<div aria-hidden="true" className="fondo-busqueda" />, document.body)}
    <header className={`sticky top-0 transition-colors duration-300 ${pantalla ? 'z-[60] bg-canvas' : buscando ? `z-[60] ${home && !scrolled ? 'bg-transparent' : 'bg-black'}` : abierto ? 'z-50 bg-canvas' : scrolled ? 'z-40 bg-black/80 backdrop-blur-xl' : home ? 'z-40 bg-transparent' : 'z-40 bg-black'}`}>
      <div className={`mx-auto flex h-16 ${ancho} items-center gap-3 px-canva tablet:h-20 tablet:gap-4 desktop:h-24`}>
        {!desktop && (
          <button
            ref={boton}
            type="button"
            aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menu}
            aria-controls="menu-principal"
            onClick={() => setMenu((m) => !m)}
            className={`-ml-1.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-ink focus-visible:outline-2 focus-visible:outline-accent ${enCarrito ? 'invisible' : ''}`}
          >
            <IconMenu variant={menu ? 'close' : 'menu'} />
          </button>
        )}
        {abierto && <Menu id="menu-principal" onClose={() => setMenu(false)} />}
        <a href="#" aria-label="AlCarrito" className="shrink-0">
          <img src={logo} alt="AlCarrito" width={86} height={42} className="h-auto w-[70px] tablet:w-[86px]" />
        </a>
        {tablet && buscador}
        <div className="ml-auto flex items-center gap-2">
          <Profile size={tablet ? 'md' : 'sm'} />
          <NotificationBell size="sm" />
          <button onClick={() => setOpen(true)} aria-label="Carrito" className="relative grid size-10 cursor-pointer place-items-center rounded-full border border-nav text-ink transition hover:border-nav hover:bg-card tablet:size-12">
            <Icon name="shopping-cart" size={20} />
            {count > 0 && (
              <Badge key={bump} type="number" className="animate-pop absolute -right-1 -top-1">
                {count}
              </Badge>
            )}
          </button>
        </div>
      </div>
      {!tablet && (
        // En el home la franja no ocupa alto: solo aparece cuando el buscador sube, sin mover la página.
        <div className={`flex px-canva pb-3 ${home ? 'pointer-events-none absolute inset-x-0 top-full *:pointer-events-auto' : ''}`}>
          {home && <div ref={fondo} aria-hidden="true" className={`absolute inset-0 !pointer-events-none bg-black/90 opacity-0 ${abierto ? 'invisible' : ''}`} />}
          {buscador}
        </div>
      )}
      {desktop && !home && (
        <nav inert={scrolled} aria-label="Navegación principal" className={`mx-auto flex ${ancho} items-center justify-between overflow-visible px-canva transition-all duration-300 ${scrolled ? 'pointer-events-none h-0 opacity-0' : 'h-12 opacity-100'} ${enCarrito ? 'invisible' : ''}`}>
          {enlacesNav}
          {accesosNav}
        </nav>
      )}
    </header>
    </>
  )
}
