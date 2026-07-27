import React from 'react';
import { Sparkles, ShieldCheck, RefreshCw, Clock, ThumbsUp, Heart } from 'lucide-react';

export default function QualityFreshness() {
  const pillars = [
    {
      icon: <RefreshCw size={32} className="pillar-icon text-red" />,
      title: "Daily Fresh Stock",
      desc: "Procured fresh every single morning to ensure tender, juicy, and premium quality meat."
    },
    {
      icon: <ShieldCheck size={32} className="pillar-icon text-green" />,
      title: "100% Halal Guarantee",
      desc: "Processed in strict adherence to Halal standards with complete purity and cleanliness."
    },
    {
      icon: <Sparkles size={32} className="pillar-icon text-amber" />,
      title: "Ultra Clean & Hygienic",
      desc: "Thoroughly washed, expertly cleaned, and packed in hygienic food-grade wrapping."
    },
    {
      icon: <Clock size={32} className="pillar-icon text-navy" />,
      title: "Convenient Doorstep Delivery",
      desc: "Fast scooter delivery right to your home in Uppalli and across Chikkamagaluru."
    }
  ];

  return (
    <section id="quality" className="section quality-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Our Promise</span>
          <h2 className="section-title">Fresh • Clean • Quality • Convenient</h2>
          <p className="section-desc">
            Why customers across Chikkamagaluru prefer New Tasty Chicken Centre for their daily poultry needs.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((item, index) => (
            <div key={index} className="pillar-card">
              <div className="pillar-icon-box">
                {item.icon}
              </div>
              <h3 className="pillar-title">{item.title}</h3>
              <p className="pillar-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Wholesale Highlight Banner */}
        <div className="wholesale-banner">
          <div className="banner-content">
            <h3 className="banner-title">Need Bulk Chicken for Events or Restaurants?</h3>
            <p className="banner-desc">
              We specialize in <strong>Wholesale Chicken Supply</strong> for hotel daily menus, wedding feasts, parties, and catering businesses at competitive bulk prices.
            </p>
          </div>
          <a href="tel:9380888568" className="btn btn-primary banner-btn">
            Inquire Wholesale Rates
          </a>
        </div>
      </div>
    </section>
  );
}
