import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { useCartStore } from '../store/cartStore'

export default function WishlistToast() {
  const notice = useCartStore((state) => state.wishlistNotice)
  const dismiss = useCartStore((state) => state.dismissWishlistNotice)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(() => dismiss(notice.id), 2800)
    return () => window.clearTimeout(timer)
  }, [dismiss, notice])

  return (
    <AnimatePresence>
      {notice && <motion.div
        className="wishlist-toast"
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
        transition={{ duration: shouldReduceMotion ? 0 : .2 }}
        key={notice.id}
      >
        <Heart size={18} fill="currentColor" /><span>{notice.message}</span>
        <button onClick={() => dismiss(notice.id)} aria-label="Dismiss favorites notification"><X size={16} /></button>
      </motion.div>}
    </AnimatePresence>
  )
}
