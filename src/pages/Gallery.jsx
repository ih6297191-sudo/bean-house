import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { publicAsset } from '../utils/assets'
import SafeImage from '../components/SafeImage'
import useModalAccessibility from '../hooks/useModalAccessibility'

export default function Gallery() {
  const images = [
    { src: publicAsset('/images/gallery/beans.jpg'), caption: 'Freshly roasted, carefully selected', category: 'Coffee' },
    { src: publicAsset('/images/products/product-cappuccino.jpg'), caption: 'A velvety cappuccino, served warm', category: 'Drinks' },
    { src: publicAsset('/images/gallery/brewing.jpg'), caption: 'The quiet precision of a brew', category: 'Coffee' },
    { src: publicAsset('/images/interiors/interior.jpg'), caption: 'An unhurried corner at the House', category: 'Interiors' },
    { src: publicAsset('/images/gallery/dessert.jpg'), caption: 'A little something alongside', category: 'Bakery' },
    { src: publicAsset('/images/products/item-24.jpg'), caption: 'Take the daily ritual home', category: 'Coffee' },
    { src: publicAsset('/images/interiors/interior.jpg'), caption: 'Warm materials, considered details', category: 'Interiors' },
    { src: publicAsset('/images/products/product-pastry.jpg'), caption: 'Baked fresh for the morning', category: 'Bakery' },
  ]
  const [category, setCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)
  const dialogRef = useRef(null)
  const categories = ['All', 'Coffee', 'Drinks', 'Bakery', 'Interiors']
  const visibleImages = images.map((image, index) => ({ ...image, index })).filter((image) => category === 'All' || image.category === category)
  const close = useCallback(() => setActiveIndex(null), [])

  useModalAccessibility(activeIndex !== null, close, dialogRef)
  useEffect(() => {
    if (activeIndex === null) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % images.length)
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex])

  const activeImage = activeIndex === null ? null : images[activeIndex]
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Coffee, considered</p><h1>Gallery</h1></section>
      <section className="gallery-content">
        <div className="gallery-filters" aria-label="Filter gallery">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="gallery-grid">{visibleImages.map(({ src, caption, category: imageCategory, index }) => <button key={src} className={`gallery-item item-${index % 5}`} onClick={() => setActiveIndex(index)} aria-label={`View ${caption}`}><SafeImage src={src} alt={caption} /><span><small>{imageCategory}</small>{caption}</span></button>)}</div>
      </section>
      {activeImage && <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" tabIndex={-1} onClick={(event) => { if (event.target === event.currentTarget) close() }}>
        <button className="lightbox-close" aria-label="Close image" onClick={close}><X /></button>
        <button className="lightbox-previous" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex - 1 + images.length) % images.length) }}><ChevronLeft /></button>
        <figure onClick={(event) => event.stopPropagation()}><SafeImage src={activeImage.src} alt={activeImage.caption} /><figcaption>{activeImage.caption}</figcaption></figure>
        <button className="lightbox-next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex + 1) % images.length) }}><ChevronRight /></button>
      </div>}
    </main>
  )
}
