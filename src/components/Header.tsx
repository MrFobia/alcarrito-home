import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Avatar, AvatarMenu, Badge, Button, ButtonMenu, DropdownMenu, DropdownMenuItem, DropdownMenuNavList, Icon, IconMenu, NotificationBell, type IconName } from 'antonia-bookcase'
import logo from '../assets/img/logo-alcarrito.svg'
import { universes } from '../data/catalog'
import { hrefCategoria } from '../data/home'
import { useCart } from '../cart'
import type { Route } from '../router'
import { Buscador } from './Buscador'
import { DESKTOP, TABLET, useMedia } from '../useMedia'
import { useBuscadorHero } from './useBuscadorHero'

// En celular los botones del encabezado miden 32 px: el área de toque crece a 40 sin cambiar lo que se ve (Button recorta por defecto).
const TOQUE = '[&>button]:relative [&>button]:overflow-visible [&>button]:after:absolute [&>button]:after:-inset-1 tablet:[&>button]:after:hidden'

function Profile({ size }: { size: 'sm' | 'md' }) {
  return (
    // Prototipo sin sesión real: cerrar sesión solo cierra el menú.
    <AvatarMenu name="Harold García" email="harold.garcia@email.com" size={size} onLogout={() => {}} className={TOQUE}>
      {([
        ['user', 'Mi perfil'],
        ['box', 'Mis pedidos'],
        ['setting', 'Configuración'],
      ] as [IconName, string][]).map(([icon, label]) => (
        <DropdownMenuItem key={label} type="icon" icon={icon} href="#">
          {label}
        </DropdownMenuItem>
      ))}
    </AvatarMenu>
  )
}

function Categories() {
  const [open, setOpen] = useState(false)

  // El panel vive en la capa superior: si la página se desplaza y la navegación se oculta, hay que cerrarlo.
  useEffect(() => {
    if (!open) return
    const desde = window.scrollY
    const on = () => {
      if (Math.abs(window.scrollY - desde) > 24) setOpen(false)
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [open])

  return (
    <DropdownMenu
      open={open}
      onOpenChange={setOpen}
      align="start"
      offset={8}
      aria-label="Categorías"
      scrollbar={false}
      maxHeight="70vh"
      // DropdownMenu no expone el área de ítems: la cuadrícula se pone desde el panel.
      className="w-[680px] [&_[role=menu]]:grid [&_[role=menu]]:grid-cols-3"
      trigger={<ButtonMenu iconRight>Categorías</ButtonMenu>}
    >
      {universes.map((u) => (
        <DropdownMenuItem key={u.name} type="avatar" avatar={<Avatar variant="photo" size="sm" src={u.image} />} href={hrefCategoria(u)}>
          {u.name}
        </DropdownMenuItem>
      ))}
    </DropdownMenu>
  )
}

const enlaces = ['Ofertas', 'Tiendas', 'Lo más vendido', 'Regalos para mamá']
const hrefDe = (l: string) => (l === 'Tiendas' ? '#tiendas' : '#')

/**
 * Menú de móvil y tablet: la hoja del Header mobile de CAOS (a todo el ancho bajo la barra) con lo que en escritorio va
 * en la segunda fila: categorías, accesos, ciudad de envío, vender y tema.
 */
function Menu({ id, onClose }: { id: string; onClose: () => void }) {
  const titulo = 'px-2 pb-1 text-[12px] font-semibold leading-5 text-sub'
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
      <div className="border-t border-divisor pt-3">
        <DropdownMenuNavList aria-label="Envío y tema">
          <DropdownMenuItem type="dropdown" className="min-h-11">
            Enviar a Bogotá
          </DropdownMenuItem>
          <DropdownMenuItem type="icon" icon="sun" className="min-h-11">
            Cambiar tema
          </DropdownMenuItem>
        </DropdownMenuNavList>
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
    <div className="flex items-center gap-3 wide:gap-5">
      <Categories />
      {enlaces.map((l) => (
        // En la barra del home, antes de 1280 px, no cabe el último enlace.
        <ButtonMenu key={l} href={hrefDe(l)} className={home && l === enlaces.at(-1) ? 'hidden wide:inline-flex' : ''}>
          {l}
        </ButtonMenu>
      ))}
    </div>
  )
  const accesosNav = (
    <div className="flex items-center gap-3 wide:gap-5">
      <ButtonMenu iconRight>Enviar a Bogotá</ButtonMenu>
      <ButtonMenu href="#">Vender</ButtonMenu>
      <Button variant="secondary" contrast="low" size="xs" iconOnly aria-label="Cambiar tema">
        <Icon name="sun" size={16} />
      </Button>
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
    <header className={`sticky top-0 transition-colors duration-300 ${pantalla ? 'z-[60] bg-canvas' : buscando ? `z-[60] ${home && !scrolled ? 'bg-transparent' : 'bg-canvas'}` : abierto ? 'z-50 bg-canvas' : scrolled ? 'z-40 bg-canvas/80 backdrop-blur-xl' : home ? 'z-40 bg-transparent' : 'z-40 bg-canvas'}`}>
      <div className={`mx-auto flex h-16 ${ancho} items-center gap-3 px-canva tablet:h-20 tablet:gap-4 desktop:h-24`}>
        {!desktop && (
          <button
            ref={boton}
            type="button"
            aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menu}
            aria-controls="menu-principal"
            onClick={() => setMenu((m) => !m)}
            className={`-ml-1.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-ink focus-visible:outline-2 focus-visible:outline-focus ${enCarrito ? 'invisible' : ''}`}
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
          <NotificationBell size={tablet ? 'sm' : 'xs'} className={TOQUE} />
          {/* El contador va fuera del botón, como en NotificationBell. */}
          <span className={`relative inline-flex ${TOQUE}`}>
            <Button variant="secondary" contrast="low" size={tablet ? 'sm' : 'xs'} iconOnly aria-label="Carrito" onClick={() => setOpen(true)}>
              {/* La `key` repite el gesto en cada producto agregado; antes del primero no hay movimiento. */}
              <Icon key={bump} name="shopping-cart" size={tablet ? 20 : 16} className={bump ? 'mov-carro' : ''} />
            </Button>
            {count > 0 && (
              <Badge key={count} type="number" className="mov-pop pointer-events-none absolute -right-1 -top-1">
                {count}
              </Badge>
            )}
          </span>
        </div>
      </div>
      {!tablet && (
        // En el home la franja no ocupa alto: solo aparece cuando el buscador sube, sin mover la página.
        <div className={`flex px-canva pb-3 ${home ? 'pointer-events-none absolute inset-x-0 top-full *:pointer-events-auto' : ''}`}>
          {home && <div ref={fondo} aria-hidden="true" className={`absolute inset-0 !pointer-events-none bg-canvas/90 opacity-0 ${abierto ? 'invisible' : ''}`} />}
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
