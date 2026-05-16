import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">☕</span>
          <span className="logo-text">Coffee R Us Admin</span>
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            🏠 Landing
          </NavLink>
          <NavLink to="/add-product" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            ➕ Add Product
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => 
            isActive ? 'nav-link active' : 'nav-link'
          }>
            📦 Products
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;