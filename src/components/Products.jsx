import React, { useState } from 'react';
import { ShoppingBag, MessageCircle, Check, Tag } from 'lucide-react';

export default function Products({ onSelectProduct }) {
  const [filter, setFilter] = useState('all');

  const productsList = [
    {
      id: 'curry-cut',
      name: 'Fresh Chicken Curry Cut',
      category: 'cuts',
      desc: 'Perfectly sized tender chicken pieces for authentic curry and gravies. Available skinless or with skin.',
      badge: 'Bestseller',
      image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80',
      options: ['Skinless Cut', 'With Skin Cut', 'Small/Large Pieces']
    },
    {
      id: 'boneless-cubes',
      name: 'Boneless Chicken Cubes',
      category: 'cuts',
      desc: '100% pure breast & thigh boneless cubes. Ideal for chicken fry, tikka, 65, kebabs, and pasta.',
      badge: 'Popular',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=80',
      options: ['Breast Boneless', 'Thigh Boneless', 'Cleaned Cubes']
    },
    {
      id: 'whole-chicken',
      name: 'Cleaned Whole Chicken',
      category: 'whole',
      desc: 'Full dressed whole chicken thoroughly washed, gutted, and prepared for roast or custom cuts.',
      badge: 'Wholesale & Retail',
      image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=700&q=80',
      options: ['Dressed Whole', 'Skinless Whole', 'Custom Cut']
    },
    {
      id: 'leg-quarters',
      name: 'Fresh Leg Quarters & Drumsticks',
      category: 'cuts',
      desc: 'Juicy, meaty drumsticks and leg quarters cleaned and prepped for tandoori, broast, or biryani.',
      badge: 'Customer Choice',
      image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=700&q=80',
      options: ['Full Leg', 'Drumstick Only', 'Thigh Only']
    },
    {
      id: 'bulk-wholesale',
      name: 'Wholesale & Bulk Supply',
      category: 'wholesale',
      desc: 'Special discounted wholesale supply for restaurants, hotels, marriage functions, and caterers.',
      badge: 'Wholesale Rates',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
      options: ['5kg+ Orders', 'Event Catering', 'Daily Hotel Supply']
    }
  ];

  const filteredProducts = filter === 'all' 
    ? productsList 
    : productsList.filter(p => p.category === filter);

  return (
    <section id="products" className="section products-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Our Offerings</span>
          <h2 className="section-title">Fresh Chicken Cuts & Wholesale Supplies</h2>
          <p className="section-desc">
            Hand-picked, 100% Halal fresh chicken processed daily with extreme hygienic care.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="product-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Products
          </button>
          <button 
            className={`filter-btn ${filter === 'cuts' ? 'active' : ''}`}
            onClick={() => setFilter('cuts')}
          >
            Fresh Cuts
          </button>
          <button 
            className={`filter-btn ${filter === 'whole' ? 'active' : ''}`}
            onClick={() => setFilter('whole')}
          >
            Whole Chicken
          </button>
          <button 
            className={`filter-btn ${filter === 'wholesale' ? 'active' : ''}`}
            onClick={() => setFilter('wholesale')}
          >
            Wholesale & Catering
          </button>
        </div>

        {/* Product Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} className="product-img" />
                <span className="product-badge">{product.badge}</span>
              </div>
              <div className="product-details">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                
                <div className="product-options-list">
                  {product.options.map((opt, i) => (
                    <span key={i} className="option-tag">
                      <Check size={12} /> {opt}
                    </span>
                  ))}
                </div>

                <div className="product-action-row">
                  <button 
                    onClick={() => onSelectProduct(product.name)}
                    className="btn btn-whatsapp w-full"
                  >
                    <MessageCircle size={18} />
                    <span>Order / Inquire</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
