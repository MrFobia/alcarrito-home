import { CartProvider } from './cart'
import { products } from './data/catalog'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Universos } from './components/Universos'
import { FeedDescubrimiento, FeedEspejo } from './components/Feed'
import { Destacado } from './components/Destacado'
import { Escena } from './components/Escena'
import { Tiendas } from './components/Tiendas'
import { Footer } from './components/Footer'
import { CartDrawer, Toast } from './components/CartDrawer'
import { QuickViewProvider } from './components/QuickView'
import { ProductPage } from './pages/ProductPage'
import { useRoute } from './router'

export default function App() {
  const route = useRoute()
  const pick = () => document.getElementById('feed')?.scrollIntoView()
  return (
    <CartProvider initial={[{ product: products.studio, qty: 1 }, { product: products.parlante, qty: 1 }]}>
      <QuickViewProvider>
        <Header />
        {route.page === 'producto' ? (
          <ProductPage id={route.id} />
        ) : (
        <main>
          <Hero />
          <Universos onPick={pick} />
          <FeedDescubrimiento />
          <Escena />
          <FeedEspejo />
          <Destacado />
          <Tiendas />
        </main>
        )}
        <Footer />
        <Toast />
        <CartDrawer />
      </QuickViewProvider>
    </CartProvider>
  )
}
