import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Minus, Plus, ArrowLeft, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import ProductCard from '../components/ProductCard'
import SafeImage from '../components/SafeImage'
import { getDefaultProductOptions, getVariantPrice } from '../utils/pricing'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)
  const [size, setSize] = useState(product ? getDefaultProductOptions(product).size : 'Regular')
  const [bagSize, setBagSize] = useState('250g')
  const [temperature, setTemperature] = useState('Hot')
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const isFavorited = useCartStore((state) => product ? state.wishlistIds.includes(product.id) : false)
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)
  const price = product ? getVariantPrice(product, { size, bagSize }) : 0
  const add = () => {
    addItem(product, {
      size,
      bagSize,
      temperature,
      quantity,
      variantLabel: product.category === 'Coffee Bags' ? `${size} · ${bagSize}` : product.category === 'Desserts & Bakery' ? 'Bakery' : `${size} · ${temperature}`,
    })
    setDrawerOpen(true)
  }
  const related = product ? products.filter((item) => item.category === product.category && item.id !== product.id).concat(products.filter((item) => item.id !== product.id)).slice(0, 3) : []

  useEffect(() => {
    if (!product) return
    setSize(getDefaultProductOptions(product).size)
    setBagSize('250g')
    setTemperature('Hot')
    setQuantity(1)
  }, [id])

  if (!product) {
    return <main className="page-main product-not-found"><p className="eyebrow">Not in the collection</p><h1>We couldn’t find that selection.</h1><p>This product may have moved or the link may be incorrect.</p><Link className="button primary" to="/menu">Return to the menu</Link></main>
  }

  return (
    <main className="page-main">
      <section className="product-detail">
        <Link className="back-link" to="/menu"><ArrowLeft size={16} /> Back to menu</Link>
        <div className="detail-image"><SafeImage src={product.image} alt={product.name} />{product.badge && <span className="badge">{product.badge}</span>}</div>
        <div className="detail-copy"><p className="eyebrow">{product.category}</p><div className="detail-title-row"><h1>{product.name}</h1><button className={isFavorited ? 'detail-favorite active' : 'detail-favorite'} aria-label={isFavorited ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`} aria-pressed={isFavorited} onClick={() => toggleWishlist(product)}><motion.span key={isFavorited ? 'favorite' : 'not-favorite'} initial={{ scale: .7 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 430, damping: 17 }}><Heart size={21} fill={isFavorited ? 'currentColor' : 'none'} /></motion.span></button></div><strong className="detail-price">৳{price}</strong><p className="detail-description">{product.description}</p><div className="ingredients"><strong>Ingredients</strong><p>{product.ingredients}</p></div><div className="how-made"><strong>How it’s made</strong><p>{product.made || 'Prepared to order with our house-roasted coffee and carefully textured milk, using precise extraction and consistent finishing.'}</p></div>
          {product.category === 'Coffee Bags' ? <><div className="option-row"><strong>Format</strong><div>{['Whole Bean','Filter Grind','Espresso Grind'].map((item) => <button key={item} className={size === item ? 'active' : ''} aria-pressed={size === item} onClick={() => setSize(item)}>{item}</button>)}</div></div><div className="option-row"><strong>Bag Size</strong><div>{['250g','500g'].map((item) => <button key={item} className={bagSize === item ? 'active' : ''} aria-pressed={bagSize === item} onClick={() => setBagSize(item)}>{item}</button>)}</div></div></> :
          product.category !== 'Desserts & Bakery' && <><div className="option-row"><strong>Temperature</strong><div>{['Hot','Iced'].map((item) => <button key={item} className={temperature === item ? 'active' : ''} aria-pressed={temperature === item} onClick={() => setTemperature(item)}>{item}</button>)}</div></div><div className="option-row"><strong>Size</strong><div>{['Small','Regular','Large'].map((item) => <button key={item} className={size === item ? 'active' : ''} aria-pressed={size === item} onClick={() => setSize(item)}>{item}</button>)}</div></div></>}
          <div className="detail-actions"><div className="quantity large"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus /></button></div><button className="button primary" onClick={add}>Add to Cart · ৳{price * quantity}</button></div>
        </div>
      </section>
      <section className="section"><p className="eyebrow">You may also enjoy</p><h2 className="section-title">Related selections</h2><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>
    </main>
  )
}
