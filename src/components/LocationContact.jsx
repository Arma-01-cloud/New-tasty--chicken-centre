import React from 'react';
import { MapPin, Phone, MessageCircle, Navigation, User, Clock, ShieldCheck, Truck } from 'lucide-react';

export default function LocationContact() {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Uppalli+Circle,+Chikkamagaluru-+577101";

  return (
    <section id="contact" className="section location-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Visit or Contact Us</span>
          <h2 className="section-title">Shop Location & Contact Details</h2>
          <p className="section-desc">
            Conveniently located at Uppalli Circle, Chikkamagaluru. Drop by our shop or place your order over phone/WhatsApp.
          </p>
        </div>

        <div className="location-grid">
          {/* Information Card */}
          <div className="location-info-card">
            <div className="shop-header-badge">
              <div className="shop-badge-icon">🍗</div>
              <div>
                <h3 className="location-shop-title">New Tasty Chicken Centre</h3>
                <span className="location-shop-tag">Wholesale & Retail</span>
              </div>
            </div>

            <div className="info-detail-list">
              <div className="info-detail-item">
                <User className="detail-icon text-red" size={20} />
                <div>
                  <span className="detail-label">Proprietor / Contact Person</span>
                  <strong className="detail-value">Mohammed. Nihal</strong>
                </div>
              </div>

              <div className="info-detail-item">
                <Phone className="detail-icon text-navy" size={20} />
                <div>
                  <span className="detail-label">Phone & WhatsApp</span>
                  <strong className="detail-value">9380888568</strong>
                </div>
              </div>

              <div className="info-detail-item">
                <MapPin className="detail-icon text-red" size={20} />
                <div>
                  <span className="detail-label">Shop Address</span>
                  <address className="detail-value not-italic">
                    Uppalli Circle, Chikkamagaluru - 577101, Karnataka
                  </address>
                </div>
              </div>

              <div className="info-detail-item">
                <Truck className="detail-icon text-amber" size={20} />
                <div>
                  <span className="detail-label">Delivery Service</span>
                  <span className="detail-value">Free Home Delivery Available</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="location-actions">
              <a href="tel:9380888568" className="btn btn-primary w-full">
                <Phone size={18} />
                <span>Call: 9380888568</span>
              </a>

              <a href="https://wa.me/919380888568" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
                <MessageCircle size={18} />
                <span>WhatsApp Us</span>
              </a>

              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full">
                <Navigation size={18} />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Box */}
          <div className="location-map-box">
            <iframe 
              title="New Tasty Chicken Centre Location Map"
              src="https://maps.google.com/maps?q=Uppalli+Circle,+Chikkamagaluru-+577101&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '380px', borderRadius: 'var(--radius-md)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            <div className="map-overlay-badge">
              <MapPin size={16} className="text-red" />
              <span>Uppalli Circle, Chikkamagaluru</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
