import { useState } from 'react'
import usePageTitle from '../hooks/usePageTitle.js'
import ProductCard from '../components/ProductCard.jsx'
import './Products.css'

const FILTERS = ['All', 'Skincare', 'Makeup', 'Body']
const PRODUCTS = [
  { name: 'Botanical Glow Serum', category: 'Skincare', description: 'A concentrated botanical blend for luminous, hydrated skin.', price: '$48', tone: 'serum' },
  { name: 'Velvet Skin Foundation', category: 'Makeup', description: 'Weightless, buildable coverage with a soft natural finish.', price: '$42', tone: 'foundation' },
  { name: 'Rose Dew Cream', category: 'Skincare', description: 'A cushiony cream that leaves skin fresh, calm, and dewy.', price: '$36', tone: 'cream' },
  { name: 'Soft Bloom Lip Color', category: 'Makeup', description: 'A comfortable wash of color inspired by garden petals.', price: '$24', tone: 'lip' },
  { name: 'Forest Mist Face Oil', category: 'Body', description: 'Silky nourishing oils to soften and restore the skin barrier.', price: '$44', tone: 'oil' },
  { name: 'Radiant Veil Highlighter', category: 'Makeup', description: 'A refined, light-catching veil for a quiet lit-from-within glow.', price: '$29', tone: 'highlight' },
]
export default function Products() {
  usePageTitle('Glowinn — Products')
  const [activeCategory, setActiveCategory] = useState('All')
  const visible = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(({ category }) => category === activeCategory)
  return <div className="page products-page"><section className="page-hero shell"><p className="section__eyebrow">The collection</p><h1>Our Products</h1><p>Thoughtfully crafted beauty for your everyday glow.</p></section><section className="shell products-page__catalog"><div className="filters" role="group" aria-label="Filter products">{FILTERS.map((item) => <button key={item} className={`filter ${activeCategory === item ? 'is-active' : ''}`} onClick={() => setActiveCategory(item)}>{item}</button>)}</div><div className="products-page__grid">{visible.map((product) => <ProductCard key={product.name} product={product} />)}</div></section></div>
}
