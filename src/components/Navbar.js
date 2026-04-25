// import { Link } from 'react-router-dom';
// import './Navbar.css';

// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <Link to="/products" className="nav-pill">SHOP</Link>
//         <button className="nav-pill">ABOUT</button>
//         <button className="nav-icon-btn" aria-label="Search">
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//             <circle cx="11" cy="11" r="7"/>
//             <line x1="16.5" y1="16.5" x2="22" y2="22"/>
//           </svg>
//         </button>
//       </div>

//       <div className="navbar-center">
//         <Link to="/" className="navbar-brand">THE FIGMA STORE</Link>
//       </div>

//       <div className="navbar-right">
//         <div className="nav-select-wrap">
//           <select className="nav-select">
//             <option>UNITED STATES</option>
//             <option>INDIA</option>
//             <option>UK</option>
//           </select>
//           <span className="select-arrow">▾</span>
//         </div>
//         <button className="nav-pill cart-pill">CART 0</button>
//       </div>
//     </nav>
//   );
// }



import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      
      {/* LEFT */}
      <div className="navbar-left">
        <Link to="/products" className="nav-pill">SHOP</Link>
        <button className="nav-pill">ABOUT</button>

        <button className="nav-icon-btn" aria-label="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="7"/>
            <line x1="16.5" y1="16.5" x2="22" y2="22"/>
          </svg>
        </button>
      </div>

      {/* CENTER */}
      <div className="navbar-center">
        <Link to="/" className="navbar-brand">THE FIGMA STORE</Link>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <div className="nav-select-wrap">
          <select className="nav-select">
            <option>UNITED STATES</option>
            <option>INDIA</option>
            <option>UK</option>
          </select>
          <span className="select-arrow">▾</span>
        </div>

        <button className="nav-pill cart-pill">CART 0</button>
      </div>

    </nav>
  );
}