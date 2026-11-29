import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="brand-icon" aria-hidden="true">
              <Leaf size={18} />
            </span>
            <span>FoodLoop</span>
          </Link>
          <p className="footer-desc">
            A zero-waste community food sharing platform connecting surplus food from
            restaurants, grocery stores, and individuals with NGOs and neighbors.
          </p>
          <p className="footer-demo-note">
            Phase 1 MVP Demo: Displaying sample food listings and sample impact statistics.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Platform</h3>
          <ul className="footer-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/browse">Browse Food</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Get Involved</h3>
          <ul className="footer-list">
            <li>
              <Link to="/register">Join as a Donor</Link>
            </li>
            <li>
              <Link to="/register">Join as a Receiver / NGO</Link>
            </li>
            <li>
              <Link to="/login">Member Login</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Community Hub</h3>
          <ul className="footer-contact">
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>Bengaluru Community Pilot</span>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <Link to="/contact">hello@foodloop.demo</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} FoodLoop. Built to reduce food waste.</p>
          <p>Zero-Waste Community Initiative</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;