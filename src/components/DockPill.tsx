import { useEffect, useRef, type ReactNode } from 'react'
import { Avatar, AvatarGroup, Badge, Icon } from 'antonia-bookcase'
import { useCart, type Notice } from '../cart'

/**
 * Píldora de cristal de los docks (home y ficha). Los avisos se muestran aquí mismo, sin toast: el aviso reemplaza por
 * un momento el contenido, la píldora ajusta su ancho y luego vuelve `children`. Si el dock estaba oculto
 * (`visible` = false), aparece solo mientras dura el aviso.
 */
export function DockPill({ visible, contentKey = 'base', children }: { visible: boolean; contentKey?: string; children: ReactNode }) {
  const { notice, noticeOn } = useCart()
  const show = visible || noticeOn
  // Un dock oculto conserva el aviso mientras se desvanece, para no mostrar su contenido de paso.
  const aviso = notice && (noticeOn || !visible) ? notice : null
  const pill = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const usado = useRef(false)

  // El ancho sigue al contenido; la transición la hace CSS. Vacío (carrito sin productos): conserva el último ancho.
  useEffect(() => {
    const el = content.current!
    const ro = new ResizeObserver(() => {
      if (el.childElementCount) pill.current!.style.width = `${el.offsetWidth + 2}px` // + borde de 1 px por lado
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Si el aviso salió de un botón del propio dock, ese botón ya no está: el foco se queda en la píldora.
  useEffect(() => {
    if (notice && usado.current && document.activeElement === document.body) pill.current?.focus({ preventScroll: true })
    usado.current = false
  }, [notice])

  return (
    <>
      <p role="status" className="sr-only">{noticeOn && notice ? [notice.title, notice.detail].filter(Boolean).join(' ') : ''}</p>
      <div
        inert={!show}
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
          show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 motion-reduce:translate-y-0'
        }`}
      >
        <div
          ref={pill}
          tabIndex={-1}
          onClickCapture={() => (usado.current = true)}
          className={`glass-dock flex justify-center overflow-hidden rounded-full outline-none transition-[width] duration-[350ms] ease-out motion-reduce:transition-none ${show ? 'pointer-events-auto' : ''}`}
        >
          <div ref={content} className="w-max shrink-0">
            {aviso ? (
              <div key={aviso.id} className="dock-swap"><Aviso {...aviso} /></div>
            ) : (
              children && <div key={contentKey} className="dock-swap flex w-[calc(100vw-34px)] max-w-[480px] items-center gap-2 py-3 pl-4 pr-3 tablet:w-auto tablet:max-w-none tablet:gap-5 tablet:pl-[18px] tablet:pr-4">{children}</div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

/** Mismo alto que el contenido del dock: miniatura o botón de 48 px, más 12 px arriba y abajo. */
function Aviso({ title, detail, images }: Notice) {
  return (
    <div aria-hidden="true" className="flex h-[72px] max-w-[min(480px,calc(100vw-34px))] items-center gap-4 pl-[18px] pr-7">
      {images && (
        <div className="relative shrink-0">
          <AvatarGroup size="md" overflowMenu={false}>
            {images.slice(0, 3).map((src, i) => <Avatar key={i} variant="photo" src={src} />)}
          </AvatarGroup>
          <Badge type="icon" state="success" icon="tick-circle" className="animate-pop absolute -bottom-0.5 -right-1" />
        </div>
      )}
      {!images && <Icon name="info-circle" size={24} />}
      <div className="min-w-0">
        <p className="truncate text-[14px] font-semibold leading-5 text-ink">{title}</p>
        {detail && <p className="text-[12px] font-light leading-[18px] text-sub">{detail}</p>}
      </div>
    </div>
  )
}
