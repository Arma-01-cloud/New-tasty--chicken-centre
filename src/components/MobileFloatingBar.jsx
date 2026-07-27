import React from 'react';
import { Phone, MessageCircle, Navigation, ShoppingBag } from 'lucide-react';

export default function MobileFloatingBar({ onOpenOrderModal }) {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Uppalli+Circle,+Chikkamagaluru-+577101";

  return (
    <div className="mobile-floating-bar">
      <a href="tel:9380888568" className="float-bar-item float-call">
        <Phone size={18} />
        <span>Call</span>
      </a>

      <button onClick={onOpenOrderModal} className="float-bar-item float-order">
        <ShoppingBag size={18} />
        <span>Order</span>
      </button>

      <a href="https://wa.me/919380888568" target="_blank" rel="noopener noreferrer" className="float-bar-item float-whatsapp">
        <MessageCircle size={18} />
        <span>WhatsApp</span>
      </a>

      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="float-bar-item float-map">
        <Navigation size={18} />
        <span>Directions</span>
      </a>
    </div>
  );
}
