import React, { useState, useEffect } from 'react';
import { X, MessageCircle, ShoppingBag, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function OrderBuilderModal({ isOpen, onClose, selectedInitialProduct }) {
  const [product, setProduct] = useState('Fresh Chicken Curry Cut');
  const [prep, setPrep] = useState('Skinless Cut');
  const [quantity, setQuantity] = useState('1 kg');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (selectedInitialProduct) {
      setProduct(selectedInitialProduct);
    }
  }, [selectedInitialProduct]);

  if (!isOpen) return null;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const phone = "919380888568";
    
    let message = `*NEW ORDER - NEW TASTY CHICKEN CENTRE*\n\n`;
    message += `🍗 *Item*: ${product}\n`;
    message += `🔪 *Cut Preference*: ${prep}\n`;
    message += `⚖️ *Quantity*: ${quantity}\n`;
    if (address.trim()) {
      message += `📍 *Delivery Address*: ${address.trim()}\n`;
    }
    if (note.trim()) {
      message += `📝 *Notes*: ${note.trim()}\n`;
    }
    message += `\n_Free Home Delivery requested in Chikkamagaluru._`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <ShoppingBag size={20} className="text-red" />
            </div>
            <div>
              <h3 className="modal-title">Quick WhatsApp Order</h3>
              <p className="modal-subtitle">Direct to Proprietor <strong>Mohammed. Nihal</strong></p>
            </div>
          </div>
          <button onClick={onClose} className="modal-close-btn" aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmitOrder} className="modal-form">
          <div className="form-group">
            <label className="form-label">Select Chicken Cut / Item</label>
            <select 
              value={product} 
              onChange={(e) => setProduct(e.target.value)}
              className="form-select"
            >
              <option value="Fresh Chicken Curry Cut">Fresh Chicken Curry Cut</option>
              <option value="Boneless Chicken Cubes">Boneless Chicken Cubes</option>
              <option value="Cleaned Whole Chicken">Cleaned Whole Chicken</option>
              <option value="Fresh Leg Quarters & Drumsticks">Fresh Leg Quarters & Drumsticks</option>
              <option value="Wholesale & Bulk Supply">Wholesale & Bulk Supply (Hotels / Events)</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Cut & Prep</label>
              <select 
                value={prep} 
                onChange={(e) => setPrep(e.target.value)}
                className="form-select"
              >
                <option value="Skinless Cut">Skinless Cut</option>
                <option value="With Skin Cut">With Skin Cut</option>
                <option value="Biryani Cut (Large Pieces)">Biryani Cut (Large Pieces)</option>
                <option value="Curry Cut (Medium Pieces)">Curry Cut (Medium Pieces)</option>
                <option value="Uncut / Whole Dressed">Uncut / Whole Dressed</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Quantity</label>
              <select 
                value={quantity} 
                onChange={(e) => setQuantity(e.target.value)}
                className="form-select"
              >
                <option value="0.5 kg">0.5 kg (500g)</option>
                <option value="1 kg">1 kg</option>
                <option value="1.5 kg">1.5 kg</option>
                <option value="2 kg">2 kg</option>
                <option value="3 kg">3 kg</option>
                <option value="5 kg">5 kg (Wholesale)</option>
                <option value="10 kg+">10 kg+ (Bulk Catering)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Delivery Address (Chikkamagaluru area)</label>
            <input 
              type="text"
              placeholder="e.g. Uppalli, H.K. Road, Housing Board..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Special Instructions (Optional)</label>
            <input 
              type="text"
              placeholder="e.g. Please deliver by 1:00 PM"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Delivery Note */}
          <div className="modal-free-delivery-note">
            <Truck size={18} className="text-amber" />
            <span><strong>Free Home Delivery</strong> on all local retail & wholesale orders!</span>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-whatsapp modal-submit-btn">
            <MessageCircle size={20} />
            <span>Send Order via WhatsApp (9380888568)</span>
          </button>
        </form>
      </div>
    </div>
  );
}
