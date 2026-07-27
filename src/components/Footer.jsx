import React from 'react';
import { Phone, MapPin, MessageCircle, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <div className="brand-logo footer-brand">
              <div className="brand-icon-wrap">
                <span className="brand-emoji">🍗</span>
              </div>
              <div className="brand-text">
                <span className="brand-name text-white">NEW TASTY</span>
                <span className="brand-sub text-red">CHICKEN CENTRE</span>
              </div>
            </div>
            <p className="footer-desc">
              Your trusted 100% Halal fresh chicken store in Chikkamagaluru. Wholesale & Retail orders delivered right to your home.
            </p>
            <div className="footer-halal-badge">
              <ShieldCheck size={16} className="text-green" />
              <span>100% Halal Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#products">Products & Cuts</a></li>
              <li><a href="#quality">Quality Standards</a></li>
              <li><a href="#contact">Shop Location</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h4 className="footer-heading">Contact Details</h4>
            <div className="footer-contact-items">
              <div className="footer-item">
                <strong className="text-white">Proprietor:</strong> Mohammed. Nihal
              </div>
              <div className="footer-item">
                <Phone size={16} className="text-red" />
                <a href="tel:9380888568">9380888568</a>
              </div>
              <div className="footer-item">
                <MessageCircle size={16} className="text-green" />
                <a href="https://wa.me/919380888568" target="_blank" rel="noopener noreferrer">WhatsApp: 9380888568</a>
              </div>
              <div className="footer-item">
                <MapPin size={16} className="text-red" />
                <span>Uppalli Circle, Chikkamagaluru- 577101</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} New Tasty Chicken Centre. All rights reserved.</p>
          <p className="footer-tagline">Fresh • Clean • Halal • Free Delivery</p>
        </div>
      </div>
    </footer>
  );
}
