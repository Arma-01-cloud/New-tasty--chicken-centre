import React from 'react';
import { CheckCircle2, Phone, MapPin, User, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          {/* Visual Side */}
          <div className="about-visual">
            <div className="about-image-card">
              <img 
                src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=80" 
                alt="Fresh Whole Raw Chicken" 
                className="about-main-img"
              />
              <div className="about-experience-badge">
                <ShieldCheck size={32} className="text-white" />
                <div>
                  <span className="badge-big-text">100%</span>
                  <span className="badge-sub-text">Halal & Fresh</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="about-content">
            <div className="section-subtitle">
              <span>About Our Shop</span>
            </div>
            <h2 className="section-title">
              Your Most Trusted Fresh Chicken Supply in Chikkamagaluru
            </h2>
            
            <p className="about-paragraph">
              At <strong>New Tasty Chicken Centre</strong>, managed by <strong>Mohammed. Nihal</strong>, located at <strong>Uppalli Circle, Chikkamagaluru</strong>, we are committed to serving the highest quality fresh chicken to households, hotels, and catering events.
            </p>

            <p className="about-paragraph">
              Whether you need daily fresh curry cuts for home cooking or bulk wholesale quantities for restaurant menus or marriage functions, we provide fresh, clean, and 100% Halal meat with free home delivery.
            </p>

            <div className="about-points">
              <div className="point-item">
                <CheckCircle2 className="point-icon" size={20} />
                <span>100% Halal Certified Processing</span>
              </div>
              <div className="point-item">
                <CheckCircle2 className="point-icon" size={20} />
                <span>Wholesale & Retail Quantities Available</span>
              </div>
              <div className="point-item">
                <CheckCircle2 className="point-icon" size={20} />
                <span>Free Home Delivery via Scooter Service</span>
              </div>
              <div className="point-item">
                <CheckCircle2 className="point-icon" size={20} />
                <span>Hygienically Cut & Neatly Packed</span>
              </div>
            </div>

            {/* Business Contact Box */}
            <div className="about-contact-card">
              <div className="owner-avatar">
                <User size={24} className="text-red" />
              </div>
              <div className="owner-info">
                <span className="owner-title">Contact Person / Owner</span>
                <strong className="owner-name">Mohammed. Nihal</strong>
                <a href="tel:9380888568" className="owner-phone">
                  <Phone size={14} /> 9380888568
                </a>
              </div>
              <a href="https://wa.me/919380888568" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
