import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBadges from './components/TrustBadges';
import About from './components/About';
import Products from './components/Products';
import OrderBuilderModal from './components/OrderBuilderModal';
import QualityFreshness from './components/QualityFreshness';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import MobileFloatingBar from './components/MobileFloatingBar';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleOpenModal = () => {
    setSelectedProduct('Fresh Chicken Curry Cut');
    setIsModalOpen(true);
  };

  const handleSelectProduct = (productName) => {
    setSelectedProduct(productName);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="app-wrapper">
      <Navbar onOpenOrderModal={handleOpenModal} />
      
      <main>
        <Hero onOpenOrderModal={handleOpenModal} />
        <TrustBadges />
        <About />
        <Products onSelectProduct={handleSelectProduct} />
        <QualityFreshness />
        <LocationContact />
      </main>

      <Footer />

      <MobileFloatingBar onOpenOrderModal={handleOpenModal} />

      <OrderBuilderModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        selectedInitialProduct={selectedProduct} 
      />
    </div>
  );
}
