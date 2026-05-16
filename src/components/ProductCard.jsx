import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';

const ProductCard = ({ product, onDelete }) => {
  const { updateProductPrice } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [editPrice, setEditPrice] = useState(product.price);
  const [isUpdating, setIsUpdating] = useState(false);
  
  const handlePriceEdit = () => {
    setIsEditing(true);
    setEditPrice(product.price);
  };
  
  const handlePriceUpdate = async () => {
    if (editPrice === product.price) {
      setIsEditing(false);
      return;
    }
    
    setIsUpdating(true);
    const result = await updateProductPrice(product.id, editPrice);
    setIsUpdating(false);
    
    if (result.success) {
      setIsEditing(false);
    } else {
      alert('Failed to update price. Please try again.');
      setEditPrice(product.price);
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handlePriceUpdate();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditPrice(product.price);
    }
  };
  
  return (
    <div style={{
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <span style={{ fontSize: '5rem' }}>☕</span>
      </div>
      
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.3rem', color: '#333', marginBottom: '0.5rem' }}>{product.name}</h3>
        <p style={{ color: '#666', lineHeight: '1.5', marginBottom: '1rem', fontSize: '0.9rem' }}>{product.description}</p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
          <span style={{ background: '#f0f0f0', padding: '0.3rem 0.8rem', borderRadius: '20px' }}>
            📍 {product.origin}
          </span>
          <span style={{
            background: product.in_stock ? '#d4edda' : '#f8d7da',
            color: product.in_stock ? '#155724' : '#721c24',
            padding: '0.3rem 0.8rem',
            borderRadius: '20px'
          }}>
            {product.in_stock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
          <span style={{ background: '#f0f0f0', padding: '0.3rem 0.8rem', borderRadius: '20px' }}>
            🔥 {product.roast_level} Roast
          </span>
        </div>
        
        <div style={{ margin: '1rem 0' }}>
          {isEditing ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$</span>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                onKeyDown={handleKeyPress}
                style={{
                  width: '100px',
                  padding: '0.5rem',
                  border: '2px solid #667eea',
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
                step="0.01"
                min="0"
                autoFocus
              />
              <button 
                onClick={handlePriceUpdate} 
                disabled={isUpdating}
                style={{
                  padding: '0.5rem 1rem',
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                {isUpdating ? 'Saving...' : '✓ Save'}
              </button>
              <button 
                onClick={() => {
                  setIsEditing(false);
                  setEditPrice(product.price);
                }} 
                style={{
                  padding: '0.5rem 1rem',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                ✗ Cancel
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#667eea' }}>${product.price.toFixed(2)}</span>
              <button onClick={handlePriceEdit} style={{
                padding: '0.5rem 1rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}>
                ✏️ Edit Price
              </button>
            </div>
          )}
        </div>
        
        <button onClick={() => onDelete(product.id)} style={{
          width: '100%',
          padding: '0.75rem',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '1rem',
          marginTop: '0.5rem'
        }}>
          🗑️ Delete Product
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
