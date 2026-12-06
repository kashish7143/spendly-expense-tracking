import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-symbol">₹</span>
            Spendly
          </Link>

          <p>
            Take control of your money with smarter
            expense tracking and simple budget management.
          </p>

          <div className="footer-social">
            <a href="mailto:support@spendly.com" aria-label="Email">✉</a>
            <a href="#" aria-label="Website">⌂</a>
            <a href="#" aria-label="Help">?</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <a href="#features">Our Features</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        {/* Features */}
        <div className="footer-links">
          <h3>Our Features</h3>
          <p>Expense Tracking</p>
          <p>Budget Planning</p>
          <p>Transaction History</p>
          <p>Expense Reports</p>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Have a question or suggestion?</p>

          <a href="mailto:support@spendly.com">
            ✉ support@spendly.com
          </a>

          <div className="footer-note">
            <span>✓</span>
            <p>Making money management easier for everyone.</p>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Spendly. All rights reserved.</p>

        <p>Smart spending. Better living. <span>♥</span></p>
      </div>

    </footer>
  );
}

export default Footer;