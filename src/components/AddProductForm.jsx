import React, { useState, useRef, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import './AddProductForm.css';

const AddProductForm = () => {
  const { addProduct } = useProducts();
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: '',
    roast_level: 'Medium'
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (message.text) setMessage({ type: '', text: '' });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setMessage({ type: 'error', text: 'Product name is required!' });
      nameInputRef.current.focus();
      return;
    }
    
    if (!formData.price || formData.price <= 0) {
      setMessage({ type: 'error', text: 'Please enter a valid price!' });
      return;
    }
    
    setSubmitting(true);
    
    const result = await addProduct({
      name: formData.name,
      description: formData.description || 'No description provided',
      origin: formData.origin || 'Unknown origin',
      price: parseFloat(formData.price),
      roast_level: formData.roast_level
    });
    
    if (result.success) {
      setMessage({ type: 'success', text: '✅ Product added successfully!' });
      setFormData({
        name: '',
        description: '',
        origin: '',
        price: '',
        roast_level: 'Medium'
      });
      nameInputRef.current.focus();
    } else {
      setMessage({ type: 'error', text: '❌ Failed to add product. Please try again.' });
    }
    
    setSubmitting(false);
    
    setTimeout(() => {
      if (message.type === 'success') {
        setMessage({ type: '', text: '' });
      }
    }, 3000);
  };
  
  const handleReset = () => {
    setFormData({
      name: '',
      description: '',
      origin: '',
      price: '',
      roast_level: 'Medium'
    });
    setMessage({ type: '', text: '' });
    nameInputRef.current.focus();
  };
  
  return (
    <div className="add-product-container">
      <div className="form-header">
        <h2>➕ Add New Product</h2>
        <p>Fill in the details below to add a new coffee product to your inventory</p>
      </div>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
      
      <form ref={formRef} onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="name">Product Name *</label>
          <input
            ref={nameInputRef}
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Ethiopian Yirgacheffe"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the flavor profile, notes, and characteristics..."
            className="form-textarea"
            rows="4"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="origin">Origin</label>
            <input
              type="text"
              id="origin"
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              placeholder="e.g., Colombia, Ethiopia"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="price">Price (USD) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="form-input"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="roast_level">Roast Level</label>
          <select
            id="roast_level"
            name="roast_level"
            value={formData.roast_level}
            onChange={handleChange}
            className="form-select"
          >
            <option value="Light">Light Roast</option>
            <option value="Medium">Medium Roast</option>
            <option value="Dark">Dark Roast</option>
          </select>
        </div>
        
        <div className="form-actions">
          <button type="submit" disabled={submitting} className="btn btn-primary">
            {submitting ? 'Adding...' : 'Add Product'}
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            Reset Form
          </button>
        </div>
      </form>
      
      <div className="form-tips">
        <h3>💡 Tips for great product listings:</h3>
        <ul>
          <li>Use descriptive names that highlight unique qualities</li>
          <li>Include tasting notes and flavor profile in description</li>
          <li>Specify the region or farm origin when known</li>
          <li>Price competitively based on quality and rarity</li>
        </ul>
      </div>
    </div>
  );
};

export default AddProductForm;