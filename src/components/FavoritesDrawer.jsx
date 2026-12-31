import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Heart, Plus, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import { getDefaultProductOptions } from '../utils/pricing'
import SafeImage from './SafeImage'
import useModalAccessibility from '../hooks/useModalAccessibility'
import { publicAsset } from '../utils/assets'

export default function FavoritesDrawer({ open, onClose }) {
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const wishlistIds = useCartStore((state) => state.wishlistIds)
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)
  const addItem = useCartStore((state) => state.addItem)
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const favorites = wishlistIds.map((id) => products.find((product) => product.id === id)).filter(Boolean)

  useModalAccessibility(open, onClose, dialogRef)

  const addToCart = (product) => {
    addItem(product, getDefaultProductOptions(product))
    onClose()
    setDrawerOpen(true)
  }

  return (
    <AnimatePresence>
      {open && <motion.div
        className="favorites-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : .22 }}
        onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      >
        <motion.aside
          ref={dialogRef}
          className="favorites-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="favorites-title"
          tabIndex={-1}
          initial={{ x: shouldReduceMotion ? 0 : 32, opacity: shouldReduceMotion ? 1 : 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: shouldReduceMotion ? 0 : 32, opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : .24, ease: 'easeOut' }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="favorites-header">
            <div><p className="eyebrow">Saved for your next visit</p><h2 id="favorites-title">Favorite Items <span>{favorites.length}</span></h2></div>
            <button className="icon-button" onClick={onClose} aria-label="Close favorite items"><X /></button>
          </div>
          {favorites.length === 0 ? <div className="favorites-empty">
            <SafeImage src={publicAsset('/images/products/item-01.jpg')} alt="Espresso cup in warm light" />
            <p className="eyebrow">A little space for what you love</p>
            <h3>Your favorites are waiting.</h3>
            <p>Save a coffee or something freshly baked and find it here next time.</p>
            <Link to="/menu" className="button primary" onClick={onClose}>Explore the menu <ArrowRight size={16} /></Link>
          </div> : <div className="favorites-list">
            {favorites.map((product) => <article className="favorite-item" key={product.id}>
              <Link className="favorite-image" to={`/product/${product.id}`} onClick={onClose}><SafeImage src={product.image} alt={product.name} /></Link>
              <div className="favorite-copy">
                <p className="eyebrow">{product.category}</p>
                <Link to={`/product/${product.id}`} onClick={onClose}><h3>{product.name}</h3></Link>
                <strong>৳{product.price}</strong>
                <div className="favorite-actions">
                  <button className="favorite-add" onClick={() => addToCart(product)}><Plus size={15} /> Add to cart</button>
                  <button className="favorite-remove" aria-label={`Remove ${product.name} from favorites`} onClick={() => toggleWishlist(product)}><Heart size={16} fill="currentColor" /></button>
                </div>
              </div>
            </article>)}
          </div>}
        </motion.aside>
      </motion.div>}
    </AnimatePresence>
  )
}
