import React, { useEffect, useState } from 'react';
import { products } from '../data/products.js';

let openProductModal = () => {};

export function showProduct(productId) {
  openProductModal(productId);
}

export default function ProductModal({ navigate }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    openProductModal = (productId) => {
      const found = products.find((item) => item.id === productId);
      if (found) setProduct(found);
    };
    return () => {
      openProductModal = () => {};
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = product ? 'hidden' : '';
    const onKey = (event) => {
      if (event.key === 'Escape') setProduct(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [product]);

  if (!product) return null;

  const goContact = (event) => {
    event.preventDefault();
    setProduct(null);
    navigate('/contact');
  };

  return (
    <div className="modal-overlay open" onClick={(event) => event.target === event.currentTarget && setProduct(null)}>
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-category">{product.category}</div>
            <h2>{product.name}</h2>
          </div>
          <button className="modal-close" onClick={() => setProduct(null)} aria-label="Close product modal">
            x
          </button>
        </div>
        <div className="modal-body">
          <div className="modal-grid">
            <div className="modal-image">
              {product.image ? <img src={product.image} alt={product.name} /> : <span>{product.emoji}</span>}
              {product.badge ? <div className="product-badge">{product.badge}</div> : null}
            </div>
            <div className="modal-info">
              <div className="modal-price">
                {product.price} <span>{product.priceNote}</span>
              </div>
              <p className="modal-desc">{product.description}</p>
              <a href="/contact" className="btn btn-primary" onClick={goContact}>Get Quote ↗</a>
              <a
                href={`https://wa.me/919810862115?text=${encodeURIComponent(`Hi, I'm interested in ${product.name}`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="spec-block">
            <div className="section-label">Specifications</div>
            <table className="specs-table">
              <tbody>
                {product.specs.map((spec) => (
                  <tr key={spec.label}>
                    <td>{spec.label}</td>
                    <td>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
