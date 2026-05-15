import React, { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/products.js';

export default function Products({ search }) {
  const initialCategory = useMemo(() => new URLSearchParams(search).get('cat') || 'All', [search]);
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');

  useEffect(() => setCategory(initialCategory), [initialCategory]);

  const filtered = products.filter((product) => {
    const inCategory = category === 'All' || product.category === category;
    const text = `${product.name} ${product.shortDesc} ${product.category}`.toLowerCase();
    return inCategory && (!query || text.includes(query.toLowerCase()));
  });

  return (
    <>
      <PageHero label="Our Catalogue" title={<>All <span>Products</span></>} text="Browse our complete range of genuine electrical components at wholesale prices." />
      <div className="filters-bar">
        <div className="filter-tabs">
          {categories.map((cat) => <button className={`filter-tab ${cat === category ? 'active' : ''}`} key={cat} onClick={() => setCategory(cat)}>{cat}</button>)}
        </div>
        <div className="search-box"><span>🔍</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." /></div>
      </div>
      <section className="products-section">
        <div className="products-count">Showing <span>{filtered.length}</span> product{filtered.length !== 1 ? 's' : ''}</div>
        <div className="products-grid">
          {filtered.length ? filtered.map((product, index) => <ProductCard product={product} key={product.id} delay={Math.min(index, 8) * 0.08} />) : <div className="no-results"><div className="icon">🔍</div><p>No products found. Try a different search or category.</p></div>}
        </div>
      </section>
    </>
  );
}

export function PageHero({ label, title, text, centered = false }) {
  return (
    <div className={`page-hero reveal ${centered ? 'centered-hero' : ''}`}>
      <div className={`section-label ${centered ? 'centered' : ''}`}>{label}</div>
      <h1 className="section-title">{title}</h1>
      <p>{text}</p>
    </div>
  );
}
