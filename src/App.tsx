import { CartProvider } from './cart'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Universos } from './components/Universos'
import { FeedDescubrimiento, FeedEspejo } from './components/Feed'
import { Destacado } from './components/Destacado'
import { Escena } from './components/Escena'
import { Tiendas } from './components/Tiendas'
import { Footer } from './components/Footer'
import { CartDrawer } from './components/CartDrawer'
import { QuickViewProvider } from './components/QuickView'
import { ProductPage } from './pages/ProductPage'
import { SearchPage } from './pages/SearchPage'
import { useRoute } from './router'

export default function App() {
  const route = useRoute()
  const pick = () => document.getElementById('feed')?.scrollIntoView()
  return (
    <CartProvider>
      <QuickViewProvider>
        <Header route={route} />
        {route.page === 'producto' ? (
          <ProductPage id={route.id} />
        ) : route.page === 'buscar' ? (
          <SearchPage q={route.q} cat={route.cat} />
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
        <CartDrawer />
      </QuickViewProvider>
    </CartProvider>
  )
}
