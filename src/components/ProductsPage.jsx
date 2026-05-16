import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import SearchBar from './SearchBar';
import ProductCard from './ProductCard';

const ProductsPage = () => {
  const { products, loading, error, deleteProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleSearch = (term) => {
    setSearchTerm(term);
  };
  
  const filteredProducts = products.filter(product => {
    const searchLower = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower) ||
      product.origin.toLowerCase().includes(searchLower)
    );
  });
  
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
    }
  };
  
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{ 
          width: '50px', 
          height: '50px', 
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto'
        }}></div>
        <p>Loading products...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }
  
  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '15px' }}>
        <h3 style={{ color: '#dc3545' }}>⚠️ Error Loading Products</h3>
        <p>{error}</p>
        <p style={{ color: '#999', fontStyle: 'italic' }}>Make sure to run: npm run server</p>
      </div>
    );
  }
  
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', color: '#333' }}>📦 Product Inventory</h2>
        <p style={{ color: '#666' }}>Manage your coffee products - search, edit prices, and delete items</p>
      </div>
      
      <SearchBar onSearch={handleSearch} />
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem',
        background: 'white',
        borderRadius: '10px',
        margin: '1rem 0',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}>
        <span>Total Products: {products.length}</span>
        <span>Showing: {filteredProducts.length}</span>
      </div>
      
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '15px' }}>
          <p>🔍 No products found matching "{searchTerm}"</p>
          <button 
            onClick={() => setSearchTerm('')} 
            style={{
              padding: '0.5rem 1rem',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
