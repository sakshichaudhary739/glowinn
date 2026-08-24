import { Link } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({ product }) {
  return <article className="product-card glass-panel">
    <div className={`product-visual product-visual--${product.tone}`} aria-hidden="true"><span /></div>
    <div className="product-card__body"><p className="product-card__category">{product.category}</p><h3>{product.name}</h3><p className="product-card__description">{product.description}</p><div className="product-card__footer"><strong>{product.price}</strong><Link className="btn btn--ink" to="/register">Explore</Link></div></div>
  </article>
}
