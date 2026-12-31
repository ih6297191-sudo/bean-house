import { Link } from 'react-router-dom'
import { Eye, Plus, Heart, X } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useCartStore } from '../store/cartStore'
import { useCallback, useRef, useState } from 'react'
import SafeImage from './SafeImage'
import { getDefaultProductOptions } from '../utils/pricing'
import useModalAccessibility from '../hooks/useModalAccessibility'

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem)
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const wish = useCartStore((state) => state.wishlistIds.includes(product.id))
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)
  const shouldReduceMotion = useReducedMotion()
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const quickViewRef = useRef(null)
  const closeQuickView = useCallback(() => setQuickViewOpen(false), [])
  const options = getDefaultProductOptions(product)
  const heartInitial = shouldReduceMotion ? false : { scale: .7 }
  const heartTransition = shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 430, damping: 17 }
  const add = () => { addItem(product, options); setDrawerOpen(true); closeQuickView() }
  useModalAccessibility(quickViewOpen, closeQuickView, quickViewRef)

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}><SafeImage src={product.image} alt={product.name} /></Link>
        {product.badge && <span className="badge">{product.badge}</span>}
        <button className={wish ? 'wishlist active' : 'wishlist'} aria-label={wish ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`} aria-pressed={wish} onClick={() => toggleWishlist(product)}><motion.span key={wish ? 'favorite' : 'not-favorite'} initial={heartInitial} animate={{ scale: 1 }} transition={heartTransition}><Heart size={18} fill={wish ? 'currentColor' : 'none'} /></motion.span></button>
        <button className="quick-view-trigger" onClick={() => setQuickViewOpen(true)} aria-label={`Quick view ${product.name}`}><Eye size={16} /> Quick view</button>
      </div>
      <div className="product-info">
        <p className="eyebrow">{product.category}</p>
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <p className="product-description">{product.description}</p>
        <div className="product-bottom"><strong>৳{product.price}</strong><button className="add-button" onClick={add} aria-label={`Add ${product.name} to cart`}><Plus size={16} /> <span>Add to Cart</span></button></div>
      </div>
      {quickViewOpen && <div className="quick-view-backdrop" onClick={(event) => { if (event.target === event.currentTarget) closeQuickView() }}>
        <section ref={quickViewRef} className="quick-view-modal" role="dialog" aria-modal="true" aria-labelledby={`quick-view-title-${product.id}`} tabIndex={-1} onClick={(event) => event.stopPropagation()}>
          <button className="quick-view-close" onClick={closeQuickView} aria-label="Close quick view"><X /></button>
          <SafeImage src={product.image} alt={product.name} />
          <div className="quick-view-copy"><p className="eyebrow">{product.category}</p><div className="quick-view-title-row"><h2 id={`quick-view-title-${product.id}`}>{product.name}</h2><button className={wish ? 'quick-view-favorite active' : 'quick-view-favorite'} aria-label={wish ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`} aria-pressed={wish} onClick={() => toggleWishlist(product)}><motion.span key={wish ? 'favorite' : 'not-favorite'} initial={heartInitial} animate={{ scale: 1 }} transition={heartTransition}><Heart size={19} fill={wish ? 'currentColor' : 'none'} /></motion.span></button></div><strong>৳{product.price}{product.category === 'Coffee Bags' ? ' · 250g' : ''}</strong><p>{product.description}</p><div className="quick-view-actions"><Link className="button outline" to={`/product/${product.id}`} onClick={closeQuickView}>Details</Link><button className="button primary" onClick={add}>Add to Cart</button></div></div>
        </section>
      </div>}
    </article>
  )
}
