import React from 'react';
import { MessageCircle, Phone, Truck, ShieldCheck, MapPin, Store, ChevronRight } from 'lucide-react';

export default function Hero({ onOpenOrderModal }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Text Content */}
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="halal-badge">
              <ShieldCheck size={16} /> 100% Halal Certified
            </span>
            <span className="delivery-badge">
              <Truck size={16} /> Free Home Delivery
            </span>
          </div>

          <h1 className="hero-title">
            Fresh, Hygienic & Premium Quality Chicken in <span className="text-highlight">Chikkamagaluru</span>
          </h1>

          <p className="hero-description">
            Welcome to <strong>New Tasty Chicken Centre</strong>. We supply 100% Halal fresh chicken for homes, hotels, restaurants, and special events. Wholesale & Retail orders delivered right to your door.
          </p>

          {/* Quick Info Grid */}
          <div className="hero-info-pills">
            <div className="info-pill">
              <Store size={18} className="pill-icon text-navy" />
              <div>
                <span className="pill-title">Wholesale & Retail</span>
                <span className="pill-sub">Bulk & Daily Home Orders</span>
              </div>
            </div>

            <div className="info-pill">
              <MapPin size={18} className="pill-icon text-red" />
              <div>
                <span className="pill-title">Uppalli Circle</span>
                <span className="pill-sub">Chikkamagaluru - 577101</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="hero-cta-group">
            <button onClick={onOpenOrderModal} className="btn btn-primary hero-btn">
              <MessageCircle size={20} />
              <span>Order via WhatsApp</span>
            </button>

            <a href="tel:9380888568" className="btn btn-secondary hero-btn">
              <Phone size={20} />
              <span>Call: 9380888568</span>
            </a>
          </div>

          {/* Contact Person Sub-note */}
          <div className="contact-person-badge">
            <span className="status-dot"></span>
            <span>Contact Proprietor: <strong>Mohammed. Nihal</strong></span>
          </div>
        </div>

        {/* Right Column: Hero Visual Card */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=1000&q=80" 
              alt="Fresh Raw Chicken Cuts at New Tasty Chicken Centre" 
              className="hero-main-img"
            />

            {/* Overlaid Floating Glass Badge 1 */}
            <div className="glass-card float-card-top">
              <div className="glass-icon-circle green">
                <ShieldCheck size={22} />
              </div>
              <div>
                <div className="glass-card-title">100% Halal Guaranteed</div>
                <div className="glass-card-sub">Handled with Strict Hygiene</div>
              </div>
            </div>

            {/* Overlaid Floating Glass Badge 2 */}
            <div className="glass-card float-card-bottom">
              <div className="glass-icon-circle amber">
                <Truck size={22} />
              </div>
              <div>
                <div className="glass-card-title">Free Home Delivery</div>
                <div className="glass-card-sub">Fast Delivery across Chikkamagaluru</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
