import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Menu from './pages/Menu'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Locations from './pages/Locations'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import NotFound from './pages/NotFound'
import { useCartStore } from './store/cartStore'
import FloatingNavigation from './components/FloatingNavigation'
import FavoritesDrawer from './components/FavoritesDrawer'
import LoginModal from './components/LoginModal'
import WishlistToast from './components/WishlistToast'

export default function App() {
  const location = useLocation()
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  useEffect(() => setDrawerOpen(false), [location.pathname, setDrawerOpen])
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <FloatingNavigation
        onFavorites={() => setFavoritesOpen(true)}
        onLogin={() => setLoginOpen(true)}
        favoritesOpen={favoritesOpen}
        loginOpen={loginOpen}
      />
      <FavoritesDrawer open={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <WishlistToast />
    </>
  )
}
