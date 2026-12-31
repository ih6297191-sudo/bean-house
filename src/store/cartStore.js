import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getDefaultProductOptions, getVariantPrice } from '../utils/pricing'

export const useCartStore = create(persist((set, get) => ({
  items: [],
  wishlistIds: [],
  wishlistNotice: null,
  wishlistNoticeId: 0,
  couponCode: '',
  drawerOpen: false,
  setDrawerOpen: (drawerOpen) => set({ drawerOpen }),
  addItem: (product, options = {}) => {
    const defaults = getDefaultProductOptions(product)
    const variant = { ...defaults, ...options }
    const key = `${product.id}-${variant.size}-${variant.bagSize || ''}-${variant.temperature || ''}`
    const existing = get().items.find((item) => item.key === key)
    if (existing) {
      set({ items: get().items.map((item) => item.key === key ? { ...item, quantity: item.quantity + (options.quantity || 1) } : item) })
    } else {
      set({ items: [...get().items, { ...product, ...variant, price: getVariantPrice(product, variant), key, quantity: options.quantity || 1 }] })
    }
  },
  toggleWishlist: (product) => set((state) => {
    const productId = typeof product === 'object' ? product.id : product
    const productName = typeof product === 'object' ? product.name : 'This selection'
    const isFavorited = state.wishlistIds.includes(productId)
    const noticeId = state.wishlistNoticeId + 1
    return {
      wishlistIds: isFavorited
        ? state.wishlistIds.filter((id) => id !== productId)
        : [...state.wishlistIds, productId],
      wishlistNoticeId: noticeId,
      wishlistNotice: {
        id: noticeId,
        message: isFavorited ? `${productName} removed from your favorites` : `${productName} added to your favorites`,
      },
    }
  }),
  dismissWishlistNotice: (noticeId) => {
    if (get().wishlistNotice && get().wishlistNotice.id === noticeId) set({ wishlistNotice: null })
  },
  applyCoupon: (code) => {
    if (code.trim().toUpperCase() !== 'BEAN10') return false
    set({ couponCode: 'BEAN10' })
    return true
  },
  removeCoupon: () => set({ couponCode: '' }),
  updateQuantity: (key, quantity) => set({ items: get().items.map((item) => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item) }),
  removeItem: (key) => set({ items: get().items.filter((item) => item.key !== key) }),
  clearCart: () => set({ items: [], couponCode: '' }),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}), {
  name: 'brew-bean-cart',
  partialize: (state) => ({ items: state.items, wishlistIds: state.wishlistIds, couponCode: state.couponCode }),
}))
