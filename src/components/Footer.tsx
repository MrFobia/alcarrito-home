import { Button, Footer as CaosFooter, Icon, Logo } from 'antonia-bookcase'
import { useRoute } from '../router'

const contacto = [
  { label: 'Línea de Atención al Cliente:', value: '323 255 4455', href: 'tel:3232554455' },
  { label: 'Línea Nacional:', value: '01 8000 942 777', href: 'tel:018000942777' },
  { label: 'Horarios de Atención:', value: <>Lunes a Viernes 7:00 am a 12:00 am.<br />Sábados 7:00 am a 6:00 pm y Domingos 8:00 am a 3:00 pm.</> },
  { label: 'Horarios de Atención chat:', value: 'Lunes a Viernes 8:00 am a 5:30 pm. Sábados 8:00 am a 12:00 pm' },
  { label: 'Correo electrónico para tratamiento de datos:', value: 'tratamiento.datos.personales@interrapidisimo.com', href: 'mailto:tratamiento.datos.personales@interrapidisimo.com' },
]
const legal = ['Política de seguridad y salud en el trabajo', 'Políticas de Privacidad', 'Política de Navegación', 'Política de seguridad']

export function Footer() {
  // La ficha usa todo el ancho de la pantalla (como el encabezado); el resto va en una caja de 1440 px.
  const ficha = useRoute().page === 'producto'
  // En pantallas más anchas el fondo sigue de lado a lado y el contenido se alinea con la caja.
  const caja = ficha ? '' : 'min-[90.0625rem]:[&>div]:px-[calc((100%-1440px)/2+var(--ds-responsive-space-canva-lateral))]'

  return (
    <CaosFooter
      type="portals"
      className={`mb-24 mt-8 desktop:mb-0 ${caja}`}
      logo={<Logo type="logo" size="lg" />}
      aboutTitle="Acerca de nosotros:"
      about="AlCarrito es el marketplace colombiano que conecta marcas verificadas de tecnología, hogar y diseño con despacho 24 h respaldado por Inter Rapidísimo."
      contact={{ title: 'Contacto', items: contacto }}
      sections={[{ title: 'Legal', items: legal.map((label) => ({ label, href: '#' })) }]}
      social={[
        { name: 'Facebook', href: '#', icon: <Icon name="facebook-circle" size={24} /> },
        { name: 'Instagram', href: '#', icon: <Icon name="instagram" size={24} /> },
      ]}
      action={<Button variant="secondary" size="sm">PQRS</Button>}
      mobileAction={<Button fullWidth>PQRS</Button>}
      copyright="Copyright © 2026 - Interrapidisimo.com"
      legal="Todos los derechos reservados"
    />
  )
}
