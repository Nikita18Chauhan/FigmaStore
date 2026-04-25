import './Footer.css';

export default function Footer({ bg = '#f5c800' }) {
  return (
    <footer className="footer" style={{ background: bg }}>
      <div className="footer-inner">
        <div className="footer-logo-arch">
          <span>THE</span>
          <span>FIGMA</span>
          <span>STORE</span>
        </div>
        <div className="footer-tagline">
          <p>OBJECTS<br />THAT INSPIRE.</p>
        </div>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Sale</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="footer-socials">
          <a href="#">FIGMA ↗</a>
          <a href="#">TWITTER</a>
          <a href="#">INSTAGRAM</a>
          <a href="#">YOUTUBE</a>
          <button className="scroll-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
        </div>
      </div>
      <div className="footer-ticker-wrap">
        <div className="footer-ticker">
          {Array(6).fill("FIGMA'S ✦ MARVELOUSLY ✦ CONSIDERED ✦ COLLECTION ✦ OF ✦ OBJECTS ✦ FOR ✦ OUR ✦ TIME ✦ ON ✦ ").join('')}
        </div>
      </div>
    </footer>
  );
}
