import React from 'react';
import { useProducts } from '../hooks/useProducts';
import './LandingPage.css';

const LandingPage = () => {
  const { storeInfo, loading, products } = useProducts();
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading store information...</p>
      </div>
    );
  }
  
  return (
    <div className="landing-page">
      <div className="hero-section">
        <h1 className="hero-title">
          Welcome to {storeInfo?.name || 'Coffee R Us'}
        </h1>
        <p className="hero-description">
          {storeInfo?.description || 'Your premium destination for artisanal coffee beans'}
        </p>
        <div className="contact-info">
          <div className="contact-card">
            <span className="contact-icon">📞</span>
            <span>{storeInfo?.phone_number || '(555) 123-4567'}</span>
          </div>
          <div className="contact-card">
            <span className="contact-icon">✉️</span>
            <span>{storeInfo?.email || 'hello@coffeerus.com'}</span>
          </div>
          <div className="contact-card">
            <span className="contact-icon">📍</span>
            <span>{storeInfo?.address || '123 Brew Ave, Coffee City'}</span>
          </div>
        </div>
      </div>
      
      <div className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Sustainably Sourced</h3>
            <p>Direct trade with farmers ensuring fair prices and quality beans</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Expertly Roasted</h3>
            <p>Small batch roasting to bring out unique flavor profiles</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Shipping</h3>
            <p>Free shipping on orders over $30. Roasted to order</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💯</div>
            <h3>Satisfaction Guaranteed</h3>
            <p>Love your coffee or we'll make it right</p>
          </div>
        </div>
      </div>
      
      <div className="stats-section">
        <div className="stat-card">
          <span className="stat-number">{products?.length || 0}+</span>
          <span className="stat-label">Premium Coffees</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">10+</span>
          <span className="stat-label">Origins</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">5000+</span>
          <span className="stat-label">Happy Customers</span>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;