import React, { useMemo, useState } from 'react';
import { categories, products } from '../data/products.js';

const emptyForm = { name: '', category: '', emoji: '📦', price: '', priceNote: '', badge: '', image: '', shortDesc: '', description: '', specs: [{ label: '', value: '' }, { label: '', value: '' }, { label: '', value: '' }] };

export default function Admin({ navigate }) {
  const [tab, setTab] = useState('list');
  const [form, setForm] = useState(emptyForm);
  const [code, setCode] = useState('');
  const productCode = useMemo(() => code, [code]);

  const goHome = (event) => {
    event.preventDefault();
    navigate('/');
  };
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const updateSpec = (index, field, value) => setForm((current) => ({ ...current, specs: current.specs.map((spec, i) => (i === index ? { ...spec, [field]: value } : spec)) }));
  const generate = () => {
    if (!form.name || !form.category || !form.shortDesc || !form.description) return;
    const specs = form.specs.filter((spec) => spec.label && spec.value);
    const newId = Math.max(...products.map((product) => product.id), 0) + 1;
    setCode(`{
  id: ${newId},
  name: '${form.name}',
  category: '${form.category}',
  emoji: '${form.emoji || '📦'}',
  image: '${form.image}',
  price: '${form.price}',
  priceNote: '${form.priceNote}',
  badge: '${form.badge}',
  shortDesc: '${form.shortDesc}',
  description: '${form.description.replace(/'/g, "\\'")}',
  specs: [
${specs.map((spec) => `    { label: '${spec.label}', value: '${spec.value}' }`).join(',\n')}
  ]
}`);
    setTab('export');
  };
  const loadProduct = (product) => {
    setForm({ ...product, specs: product.specs.length ? product.specs : emptyForm.specs });
    setTab('add');
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>⚡ Admin Panel - Vandana Electricals</h1>
        <div><span>{products.length} products</span><a href="/" onClick={goHome}>View Website</a></div>
      </header>
      <main className="admin-main">
        <div className="notice"><strong>How to add/remove products:</strong> Use this form to generate product code, then paste it into <code>src/data/products.js</code>. This React version keeps product data as an exported module.</div>
        <div className="tab-bar">
          {['list', 'add', 'export'].map((item) => <button key={item} className={`tab ${tab === item ? 'active' : ''}`} onClick={() => setTab(item)}>{item === 'list' ? 'Product List' : item === 'add' ? 'Add Product' : 'Export Code'}</button>)}
        </div>
        {tab === 'list' ? (
          <div>
            <div className="section-title admin-title">Current Products <span>{products.length}</span></div>
            <div className="product-list">
              {products.map((product) => <div className="product-row" key={product.id}><div className="prod-emoji">{product.emoji}</div><div className="prod-info"><div className="name">{product.name}</div><div className="meta">{product.category} · ID: {product.id}</div></div><div className="prod-price">{product.price}</div><div className={`badge ${product.badge ? '' : 'empty'}`}>{product.badge || '-'}</div><button className="btn-sm btn-edit" onClick={() => loadProduct(product)}>Edit</button></div>)}
            </div>
          </div>
        ) : null}
        {tab === 'add' ? (
          <div className="add-form">
            <div className="form-grid">
              <AdminInput label="Product Name" value={form.name} onChange={(value) => update('name', value)} />
              <div className="form-group"><label>Category</label><select value={form.category} onChange={(event) => update('category', event.target.value)}><option value="">- Select -</option>{categories.filter((cat) => cat !== 'All').map((cat) => <option key={cat}>{cat}</option>)}</select></div>
              <AdminInput label="Emoji Icon" value={form.emoji} onChange={(value) => update('emoji', value)} />
              <AdminInput label="Price" value={form.price} onChange={(value) => update('price', value)} />
              <AdminInput label="Price Note" value={form.priceNote} onChange={(value) => update('priceNote', value)} />
              <AdminInput label="Badge" value={form.badge} onChange={(value) => update('badge', value)} />
              <AdminInput label="Image Path" value={form.image} onChange={(value) => update('image', value)} />
              <AdminInput label="Short Description" value={form.shortDesc} onChange={(value) => update('shortDesc', value)} full />
              <div className="form-group full"><label>Full Description</label><textarea value={form.description} onChange={(event) => update('description', event.target.value)} /></div>
              <div className="specs-editor">
                <label>Specifications</label>
                {form.specs.map((spec, index) => <div className="spec-row" key={index}><input placeholder="Label" value={spec.label} onChange={(event) => updateSpec(index, 'label', event.target.value)} /><input placeholder="Value" value={spec.value} onChange={(event) => updateSpec(index, 'value', event.target.value)} /><button onClick={() => update('specs', form.specs.filter((_, i) => i !== index))}>x</button></div>)}
                <button className="btn-add-spec" onClick={() => update('specs', [...form.specs, { label: '', value: '' }])}>+ Add Specification Row</button>
              </div>
              <div className="form-actions"><button className="btn-primary" onClick={generate}>Generate Product Code</button><button className="btn-secondary" onClick={() => setForm(emptyForm)}>Clear Form</button></div>
            </div>
          </div>
        ) : null}
        {tab === 'export' ? (
          <div>
            <div className="section-title admin-title">Generated Code</div>
            {productCode ? <pre className="code-block">{productCode}</pre> : <p className="muted">Generated product code will appear here after you fill the form and click Generate.</p>}
          </div>
        ) : null}
      </main>
    </div>
  );
}

function AdminInput({ label, value, onChange, full = false }) {
  return <div className={`form-group ${full ? 'full' : ''}`}><label>{label}</label><input value={value} onChange={(event) => onChange(event.target.value)} /></div>;
}
