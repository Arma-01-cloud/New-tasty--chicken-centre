import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, ShieldCheck, MapPin, ShoppingBag } from 'lucide-react';

export default function Navbar({ onOpenOrderModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo & Name */}
        <a href="#home" className="brand-logo">
          <div className="brand-icon-wrap">
            <span className="brand-emoji">🍗</span>
          </div>
          <div className="brand-text">
            <span className="brand-name">NEW TASTY</span>
            <span className="brand-sub">CHICKEN CENTRE</span>
          </div>
        </a>

        {/* Halal Badge Pill - Visible Header */}
        <div className="header-halal-badge desktop-only">
          <ShieldCheck size={18} className="text-green" />
          <span>100% Halal</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#products" className="nav-link">Products & Cuts</a>
          <a href="#quality" className="nav-link">Quality</a>
          <a href="#contact" className="nav-link">Location</a>
        </nav>

        {/* Header Action Buttons */}
        <div className="header-actions">
          <a href="tel:9380888568" className="btn btn-outline nav-btn-call desktop-only">
            <Phone size={16} />
            <span>9380888568</span>
          </a>

          <button onClick={onOpenOrderModal} className="btn btn-primary nav-btn-order">
            <ShoppingBag size={18} />
            <span>Order Now</span>
          </button>

          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <nav className="mobile-nav-links">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)}>Products & Cuts</a>
            <a href="#quality" onClick={() => setMobileMenuOpen(false)}>Quality & Hygiene</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Location & Contact</a>
          </nav>
          <div className="mobile-drawer-contact">
            <p className="contact-person-label">Proprietor: <strong>Mohammed. Nihal</strong></p>
            <a href="https://wa.me/919380888568" className="btn btn-whatsapp w-full" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              <span>WhatsApp: 9380888568</span>
            </a>
            <a href="tel:9380888568" className="btn btn-primary w-full" style={{ marginTop: '0.5rem' }}>
              <Phone size={18} />
              <span>Call: 9380888568</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
