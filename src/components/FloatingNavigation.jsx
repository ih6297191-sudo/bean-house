import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Coffee, Heart, House, UserRound } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

export default function FloatingNavigation({ onFavorites, onLogin, favoritesOpen, loginOpen }) {
  const [visible, setVisible] = useState(false)
  const lastScrollY = useRef(0)
  const shouldReduceMotion = useReducedMotion()
  const { pathname } = useLocation()
  const favoritesCount = useCartStore((state) => state.wishlistIds.length)

  useEffect(() => {
    lastScrollY.current = window.scrollY
    const handleScroll = () => {
      const currentY = window.scrollY
      if (currentY < 120) setVisible(false)
      else if (currentY > lastScrollY.current) setVisible(true)
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const itemClass = ({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`

  return (
    <AnimatePresence>
      {visible && <motion.nav
        className="floating-bottom-nav"
        aria-label="Quick navigation"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        transition={{ duration: shouldReduceMotion ? 0 : .22, ease: 'easeOut' }}
      >
        <NavLink to="/" end className={itemClass}>
          <House size={19} strokeWidth={1.7} /><span>Home</span>
        </NavLink>
        <button className={`bottom-nav-item${favoritesOpen ? ' active' : ''}`} onClick={onFavorites} aria-label={`Favorite Items, ${favoritesCount} saved`} aria-pressed={favoritesOpen}>
          <span className="bottom-nav-icon"><Heart size={19} strokeWidth={1.7} /><span className="bottom-nav-badge">{favoritesCount > 99 ? '99+' : favoritesCount}</span></span><span>Favorite Items</span>
        </button>
        <NavLink to="/menu" className={() => `bottom-nav-item${pathname === '/menu' || pathname.startsWith('/product/') ? ' active' : ''}`}>
          <Coffee size={19} strokeWidth={1.7} /><span>Menu</span>
        </NavLink>
        <button className={`bottom-nav-item${loginOpen ? ' active' : ''}`} onClick={onLogin} aria-label="Open Me and sign in" aria-pressed={loginOpen}>
          <UserRound size={19} strokeWidth={1.7} /><span>Me</span>
        </button>
      </motion.nav>}
    </AnimatePresence>
  )
}
