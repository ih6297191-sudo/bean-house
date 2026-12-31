export function getDefaultProductOptions(product) {
  if (product.category === 'Coffee Bags') {
    return { size: 'Whole Bean', bagSize: '250g', variantLabel: 'Whole Bean · 250g' }
  }
  if (product.category === 'Desserts & Bakery') {
    return { size: 'Bakery', variantLabel: 'Bakery' }
  }
  return { size: 'Regular', temperature: 'Hot', variantLabel: 'Regular · Hot' }
}

export function getVariantPrice(product, options = {}) {
  if (product.category === 'Coffee Bags') {
    return options.bagSize === '500g' ? Math.round((product.price * 1.8) / 10) * 10 : product.price
  }
  if (product.category === 'Desserts & Bakery') return product.price
  if (options.size === 'Small') return Math.max(0, product.price - 40)
  if (options.size === 'Large') return product.price + 60
  return product.price
}

export function getDeliveryFee(subtotal) {
  return subtotal === 0 || subtotal >= 2000 ? 0 : 80
}

export function getDiscount(subtotal, couponCode) {
  return couponCode === 'BEAN10' ? Math.round(subtotal * 0.1) : 0
}
