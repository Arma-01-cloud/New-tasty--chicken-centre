import React from 'react';
import { ShieldCheck, Truck, Store, MapPin, Award, HeartHandshake } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    {
      icon: <ShieldCheck className="trust-icon text-green" size={28} />,
      title: "100% Halal Certified",
      desc: "Strictly Halal processed chicken following pristine hygienic standards.",
      tag: "Guaranteed"
    },
    {
      icon: <Truck className="trust-icon text-amber" size={28} />,
      title: "Free Home Delivery",
      desc: "Quick doorstep scooter delivery for all your household & party orders.",
      tag: "Fast Service"
    },
    {
      icon: <Store className="trust-icon text-navy" size={28} />,
      title: "Wholesale & Retail",
      desc: "Serving both daily household orders and bulk hotel/caterer requirements.",
      tag: "Best Rates"
    },
    {
      icon: <MapPin className="trust-icon text-red" size={28} />,
      title: "Trusted Local Shop",
      desc: "Conveniently located on H. K. Road, Uppalli, Chikkamagaluru.",
      tag: "Chikkamagaluru"
    }
  ];

  return (
    <section className="trust-section">
      <div className="container">
        <div className="trust-grid">
          {badges.map((badge, idx) => (
            <div key={idx} className="trust-card">
              <div className="trust-card-header">
                {badge.icon}
                <span className="trust-badge-tag">{badge.tag}</span>
              </div>
              <h3 className="trust-card-title">{badge.title}</h3>
              <p className="trust-card-desc">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
