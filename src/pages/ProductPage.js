import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import data from '../data/products';
import './ProductPage.css';

function getAllProducts() {
  const p = data.products[0];
  const all = [];
  ['mens', 'womens', 'accessories'].forEach((cat) =>
    (p[cat] || []).forEach((item) => all.push({ ...item, _cat: cat }))
  );
  return all;
}

const SIZES = ['S', 'M', 'L', 'XL', '2XL'];

export default function ProductPage() {
  const { id } = useParams();
  const product = getAllProducts().find((p) => String(p.id) === String(id));

  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState('S');
  const [qty, setQty] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!product) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: '80px 40px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Anton, sans-serif', marginBottom: 20 }}>Product not found</h2>
          <Link to="/products" style={{ textDecoration: 'underline' }}>← Back to shop</Link>
        </div>
      </div>
    );
  }

  const allImgs = [product.thumbnail, ...product.images];
  const isSoldOut = product.quantity === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowForm(false);
    setSubmitted(true);
  };

  const catBadge = product._cat === 'accessories' ? 'ACCESSORIES'
    : product._cat === 'womens' ? 'LAYERS'
    : 'COMPONENTS';

  const badgeClass = product._cat === 'accessories' ? 'badge-acc'
    : product._cat === 'womens' ? 'badge-green'
    : 'badge-blue';

  return (
    <div className="prod-page">
      <Navbar />

      <div className="prod-breadcrumb">
        <Link to="/products">← Products</Link>
        <span className="bc-sep"> / </span>
        <span>{product.title}</span>
      </div>

      <div className="prod-layout">
        {/* Left: thumbnail strip */}
        <div className="thumb-strip">
          {allImgs.slice(0, 5).map((src, i) => (
            <button
              key={i}
              className={`thumb-btn ${activeImg === i ? 'active' : ''}`}
              onClick={() => setActiveImg(i)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>

        {/* Center: main image */}
        <div className="main-img-wrap">
          <img src={allImgs[activeImg]} alt={product.title} />
        </div>

        {/* Right: details */}
        <div className="prod-details">
          <span className={`detail-badge ${badgeClass}`}>{catBadge}</span>

          <h1 className="prod-name">{product.title}</h1>

          {/* Sizes */}
          <div className="sizes-row">
            {SIZES.map((s) => (
              <button
                key={s}
                className={`sz-btn ${size === s ? 'active' : ''}`}
                onClick={() => setSize(s)}
                disabled={isSoldOut}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Quantity */}
          <div className="qty-row">
            <button className="qty-circle" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={isSoldOut}>−</button>
            <span className="qty-num">{qty}</span>
            <button className="qty-circle" onClick={() => setQty((q) => q + 1)} disabled={isSoldOut}>+</button>
          </div>

          {/* Action button */}
          <button
            className={`action-btn ${isSoldOut ? 'sold-out' : 'buy'}`}
            disabled={isSoldOut}
            onClick={() => !isSoldOut && setShowForm(true)}
          >
            {isSoldOut ? 'SOLD OUT' : 'BUY NOW'}
          </button>

          <p className="detail-price">Rs. {(product.price * qty).toLocaleString('en-IN')}</p>

          <p className="detail-desc">{product.description}</p>

          {product._cat !== 'accessories' && (
            <p className="detail-meta">
              <em>100% cotton, unisex sizing. Printed with puff ink on a Comfort Colors tee.</em>
            </p>
          )}
        </div>
      </div>

      {/* ── Contact Form Modal ── */}
      {showForm && (
        <div className="modal-bg" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setShowForm(false)}>✕</button>
            <h2>Complete Your Order</h2>
            <p className="modal-sub">
              {product.title} · Size {size} · Qty {qty} · <strong>Rs. {(product.price * qty).toLocaleString('en-IN')}</strong>
            </p>
            <form onSubmit={handleSubmit} className="order-form">
              <div className="form-2col">
                <div className="form-field">
                  <label>First Name *</label>
                  <input required value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} placeholder="John" />
                </div>
                <div className="form-field">
                  <label>Last Name *</label>
                  <input required value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} placeholder="Doe" />
                </div>
              </div>
              <div className="form-field">
                <label>Email Address *</label>
                <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="john@example.com" />
              </div>
              <div className="form-field">
                <label>Phone Number *</label>
                <input type="tel" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 98765 43210" />
              </div>
              <div className="form-field">
                <label>Address *</label>
                <textarea required rows={3} value={form.address} onChange={e => setForm({...form, address: e.target.value})} placeholder="Street, City, State, PIN" />
              </div>
              <button type="submit" className="submit-btn">CONFIRM ORDER →</button>
            </form>
          </div>
        </div>
      )}

      {/* Success toast */}
      {submitted && (
        <div className="toast">
          ✅ Order placed! We'll reach you at {form.email}
          <button onClick={() => setSubmitted(false)}>✕</button>
        </div>
      )}

      <Footer bg="#c9b0f0" />
    </div>
  );
}
