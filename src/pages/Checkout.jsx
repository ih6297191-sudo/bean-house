import { useState } from 'react'
import { Check, CreditCard, Banknote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import SafeImage from '../components/SafeImage'
import { getDeliveryFee, getDiscount } from '../utils/pricing'
export default function Checkout() {
  const { items, total, clearCart, couponCode } = useCartStore()
  const [confirmed, setConfirmed] = useState(false)
  const [payment, setPayment] = useState('Cash')
  const subtotal = total()
  const delivery = getDeliveryFee(subtotal)
  const discount = getDiscount(subtotal, couponCode)
  const orderTotal = subtotal + delivery - discount
  const submit = (event) => { event.preventDefault(); if (!event.currentTarget.checkValidity()) return event.currentTarget.reportValidity(); setConfirmed(true); clearCart() }
  if (confirmed) return <main className="confirmation"><div className="confirm-icon"><Check /></div><p className="eyebrow">Demo order confirmed</p><h1>Thank you for your order.</h1><p>This is a frontend demonstration. No payment was processed and no real order was placed.</p><Link className="button primary" to="/">Return Home</Link></main>
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Almost yours</p><h1>Checkout</h1></section>
      {items.length === 0 ? <section className="empty-cart"><h2>Nothing to check out yet.</h2><Link className="button primary" to="/menu">Browse Menu</Link></section> :
      <section className="checkout-section"><form className="checkout-form" onSubmit={submit}>
        <h2>Customer &amp; delivery</h2><div className="form-grid"><label>Full name<input name="name" autoComplete="name" required minLength="2" /></label><label>Phone number<input name="phone" autoComplete="tel" required type="tel" minLength="7" maxLength="20" pattern="\+?[0-9 ]{7,18}" /></label><label className="full">Email address<input name="email" autoComplete="email" required type="email" /></label><label className="full">Delivery address<textarea name="address" autoComplete="street-address" required minLength="8" rows="3" /></label></div>
        <h2>Payment method <span>Demo only</span></h2><div className="payment-options"><button type="button" className={payment === 'Cash' ? 'active' : ''} onClick={() => setPayment('Cash')}><Banknote />Cash on delivery</button><button type="button" className={payment === 'Card' ? 'active' : ''} onClick={() => setPayment('Card')}><CreditCard />Demo card</button></div>
        <p className="demo-notice">This is a frontend demonstration. No real payment or order will be processed.</p><button className="button primary" type="submit">Place Demo Order · ৳{orderTotal}</button>
      </form><aside className="order-summary"><h3>Order Summary</h3>{items.map((item) => <div className="summary-line" key={item.key}><SafeImage src={item.image} alt="" /><span>{item.name}<small>{item.variantLabel || [item.size, item.temperature].filter(Boolean).join(' · ')} · {item.quantity} × ৳{item.price}</small></span><strong>৳{item.price * item.quantity}</strong></div>)}<hr /><div><span>Subtotal</span><strong>৳{subtotal}</strong></div><div><span>Delivery</span><strong>{delivery ? `৳${delivery}` : 'Free'}</strong></div>{discount > 0 && <div><span>BEAN10 discount</span><strong>−৳{discount}</strong></div>}<div className="total"><span>Total</span><strong>৳{orderTotal}</strong></div><p className="demo-notice">No real payment or order is processed.</p></aside></section>}
    </main>
  )
}
