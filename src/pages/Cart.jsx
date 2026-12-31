import { useState } from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import SafeImage from '../components/SafeImage'
import { getDeliveryFee, getDiscount } from '../utils/pricing'
export default function Cart() {
  const { items, updateQuantity, removeItem, total, couponCode, applyCoupon, removeCoupon } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const subtotal = total()
  const delivery = getDeliveryFee(subtotal)
  const discount = getDiscount(subtotal, couponCode)
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Your selections</p><h1>Shopping Cart</h1></section>
      <section className="cart-page">{items.length === 0 ? <div className="empty-cart"><h2>Your cart is empty</h2><p>Explore the menu and find a new favourite.</p><Link className="button primary" to="/menu">Browse Menu</Link></div> :
        <><div className="cart-lines">{items.map((item) => <article className="cart-line" key={item.key}><SafeImage src={item.image} alt={item.name} /><div><p className="eyebrow">{item.category}</p><Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link><p>{item.variantLabel || [item.size, item.temperature].filter(Boolean).join(' · ')}</p></div><div className="quantity"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.key, item.quantity - 1)}><Minus /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.key, item.quantity + 1)}><Plus /></button></div><strong>৳{item.price * item.quantity}</strong><button className="remove" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`}><Trash2 /></button></article>)}</div><aside className="order-summary"><h3>Order Summary</h3><div><span>Subtotal</span><strong>৳{subtotal}</strong></div><div><span>Delivery</span><strong>{delivery ? `৳${delivery}` : 'Free'}</strong></div>
          <form className="coupon-form" onSubmit={(event) => { event.preventDefault(); const valid = applyCoupon(couponInput); setCouponMessage(valid ? 'BEAN10 applied — 10% off your subtotal.' : 'That code is not available. Try BEAN10.'); if (valid) setCouponInput('') }}>
            <label htmlFor="coupon-code">Promo code</label><div><input id="coupon-code" value={couponInput} onChange={(event) => setCouponInput(event.target.value)} placeholder="Enter code" disabled={Boolean(couponCode)} /><button type="submit" disabled={Boolean(couponCode)}>Apply</button></div>
            {couponCode && <button className="coupon-remove" type="button" onClick={() => { removeCoupon(); setCouponMessage('') }}>Remove BEAN10</button>}
            {couponMessage && <p role="status">{couponMessage}</p>}
          </form>
          {discount > 0 && <div><span>BEAN10 discount</span><strong>−৳{discount}</strong></div>}<hr /><div className="total"><span>Total</span><strong>৳{subtotal + delivery - discount}</strong></div><p className="demo-notice">Delivery is ৳80 under ৳2,000, free above. Demo checkout only.</p><Link className="button primary" to="/checkout">Continue to Checkout</Link></aside></>}
      </section>
    </main>
  )
}
