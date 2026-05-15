import { showProduct } from './ProductModal.jsx';
import React from 'react';

export default function ProductCard({ product, delay = 0 }) {
  return (
    <button className="card product-card reveal" style={{ '--reveal-delay': `${delay}s` }} onClick={() => showProduct(product.id)}>
      <div className="product-card-img">
        {product.image ? <img src={product.image} alt={product.name} /> : <span>{product.emoji}</span>}
        <div className="overlay">View Details</div>
      </div>
      <div className="product-card-body">
        <div className="product-card-cat">{product.category}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-desc">{product.shortDesc}</div>
        <div className="product-card-footer">
          <div className="product-card-price">
            {product.price} <span>{product.priceNote}</span>
          </div>
          {product.badge ? <span className="badge-pill">{product.badge}</span> : null}
        </div>
      </div>
    </button>
  );
}
