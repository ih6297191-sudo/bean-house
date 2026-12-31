import { useCallback, useRef } from 'react'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import SafeImage from './SafeImage'
import useModalAccessibility from '../hooks/useModalAccessibility'

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, updateQuantity, removeItem, total } = useCartStore()
  const drawerRef = useRef(null)
  const close = useCallback(() => setDrawerOpen(false), [setDrawerOpen])
  useModalAccessibility(drawerOpen, close, drawerRef)
  return (
    <>
      {drawerOpen && <button className="drawer-backdrop" aria-label="Close cart" onClick={close} />}
      <aside ref={drawerRef} className={drawerOpen ? 'cart-drawer open' : 'cart-drawer'} role={drawerOpen ? 'dialog' : undefined} aria-modal={drawerOpen || undefined} aria-hidden={!drawerOpen} aria-labelledby="cart-drawer-title" tabIndex={-1}>
        <div className="drawer-header"><h2 id="cart-drawer-title">Your Cart</h2><button className="icon-button" onClick={close} aria-label="Close cart"><X /></button></div>
        <div className="drawer-items">
          {items.length === 0 ? <div className="empty-cart"><p>Your cart is waiting.</p><Link to="/menu" onClick={close} className="button primary">Explore Menu</Link></div> :
            items.map((item) => <div className="drawer-item" key={item.key}>
              <SafeImage src={item.image} alt="" />
              <div><Link to={`/product/${item.id}`} onClick={close}><h4>{item.name}</h4></Link><p>{item.variantLabel || [item.size, item.temperature].filter(Boolean).join(' · ')}</p><strong>৳{item.price * item.quantity}</strong><div className="quantity"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.key, item.quantity - 1)}><Minus /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.key, item.quantity + 1)}><Plus /></button></div></div>
              <button className="remove" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`}><Trash2 /></button>
            </div>)
          }
        </div>
        {items.length > 0 && <div className="drawer-footer"><div><span>Subtotal</span><strong>৳{total()}</strong></div><Link to="/checkout" onClick={close} className="button primary">Proceed to Checkout</Link><Link to="/cart" onClick={close} className="text-link">View full cart</Link></div>}
      </aside>
    </>
  )
}
