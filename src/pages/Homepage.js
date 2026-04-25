import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import data from '../data/products';
import './Homepage.css';

const heroImages = [
  data.products[0].womens[0].thumbnail,
  data.products[0].accessories[0].thumbnail,
  data.products[0].mens[0].thumbnail,
  data.products[0].womens[1].thumbnail,
];

const categories = [
  { key: 'womens', label: "WOMEN'S", img: data.products[0].womens[0].thumbnail },
  { key: 'accessories', label: 'ACCESSORIES', img: data.products[0].accessories[1].thumbnail },
  { key: 'mens', label: "MEN'S", img: data.products[0].mens[0].thumbnail },
];

export default function Homepage() {
  return (
    <div className="homepage">
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-row">
          {heroImages.map((src, i) => (
            <div key={i} className={`hero-item hero-item-${i}`}>
              <img src={src} alt="" />
            </div>
          ))}
        </div>
      </section>

      {/* TAGLINE */}
      <section className="tagline-section">
        <h1 className="tagline">
          FIGMA'S <span className="purple">✺</span> COLLECTION <span className="red">✕</span> OF <br />
          <span className="underline">LAYERS</span> <span className="orange">↻</span> AND 
          <span className="green"> ⊞ </span>
          <span className="underline">COMPONENTS</span> <span className="yellow">✺</span> FOR <br />
          YOU <span className="purple">◠</span> AND <span className="yellow">⊂</span> YOUR 
          <span className="green"> △ </span> FRIENDS
        </h1>
      </section>

      {/* FEATURED */}
    <section className="featured">
  <div className="featured-frame">
    <div className="featured-inner">

      <span className="badge badge-orange">JUST DROPPED</span>

      <div className="featured-left">
        <h2>FIGMA X WORK<br />LOUDER</h2>
        <p>Meet the limited edition Figma Creator Micro Keyboard</p>
        <button className="btn-preorder">PREORDER</button>
      </div>

      <div className="featured-right">
        <img src={data.products[0].accessories[0].thumbnail} alt="" />
        <span className="badge badge-yellow">NEW NEW</span>
        <span className="badge badge-outline">LIMITED EDITION</span>
      </div>

    </div>
  </div>
</section>

      {/* CATEGORIES */}
      <section className="categories-section">
        {categories.map((cat) => (
          <Link key={cat.key} to={`/products?category=${cat.key}`} className="cat-card">
            <div className="cat-img-wrap">
              <img src={cat.img} alt="" />
            </div>
            <div className="cat-label-wrap">
              <span className="cat-sub">CATEGORY</span>
              <span className="cat-name">{cat.label}</span>
            </div>
          </Link>
        ))}
      </section>

      <Footer />
    </div>
  );
}