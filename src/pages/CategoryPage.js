import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import data from '../data/products';
import './CategoryPage.css';

const CAT_KEYS = ['mens', 'womens', 'accessories'];

function getAllProducts() {
  const p = data.products[0];
  const all = [];
  CAT_KEYS.forEach((cat) => (p[cat] || []).forEach((item) => all.push({ ...item, _cat: cat })));
  return all;
}

const CAT_LABELS = {
  all: 'ALL',
  mens: "MEN'S",
  womens: "WOMEN'S",
  accessories: 'ACCESSORIES',
};

export default function CategoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('category') || 'all';

  let products = getAllProducts();
  if (activeCat !== 'all') {
    products = products.filter((p) => p._cat === activeCat);
  }

  const pageTitle = activeCat === 'all' ? 'ALL PRODUCTS' : CAT_LABELS[activeCat];

  return (
    <div className="cat-page">
      <Navbar />

      <div className="cat-header">
        <h1 className="cat-heading">
          <span className="cat-pre">CATEGORY</span>
          {pageTitle}
        </h1>

        <div className="filter-tabs">
          {['all', ...CAT_KEYS].map((c) => (
            <button
              key={c}
              className={`filter-tab ${activeCat === c ? 'active' : ''}`}
              onClick={() => setSearchParams(c === 'all' ? {} : { category: c })}
            >
              {CAT_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <Link to={`/products/${product.id}`} key={product.id} className="prod-card">
            <div className="prod-img-wrap">
              <img
                src={product.thumbnail}
                alt={product.title}
                onError={(e) => { e.target.style.background = '#ddd'; }}
              />
              {product.quantity === 0 && (
                <div className="sold-out-tag">SOLD OUT</div>
              )}
            </div>
            <div className="prod-info">
              <div className="prod-row">
                <span className="prod-new">New!</span>
                <span className="prod-price">Rs. {product.price.toLocaleString('en-IN')}</span>
              </div>
              <span className="prod-title">{product.title}</span>
            </div>
          </Link>
        ))}
      </div>

      <Footer bg="#f5c800" />
    </div>
  );
}
