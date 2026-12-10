import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  const [menu, setMenu] = useState(false);

  return (
    <header className="header">
      <div className="head">

        <Link to="/" className="logo">
          <span className="logo-icon">₹</span>
          <span>Spendly</span>
        </Link>

        <nav className={menu ? 'nav show' : 'nav'}>
          <Link to="/" onClick={() => setMenu(false)}>
            Home
          </Link>

          <Link to="/about" onClick={() => setMenu(false)}>
            About
          </Link>

          <Link to="/login" onClick={() => setMenu(false)}>
            Login
          </Link>

          <Link
            to="/signup"
            className="start-btn"
            onClick={() => setMenu(false)}
          >
            Get Started →
          </Link>
        </nav>

        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
        >
          {menu ? '✕' : '☰'}
        </button>

      </div>
    </header>
  );
}

export default Header;