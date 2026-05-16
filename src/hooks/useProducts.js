import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [storeInfo, setStoreInfo] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const [productsRes, storeRes] = await Promise.all([
        axios.get(`${API_URL}/products`),
        axios.get(`${API_URL}/store_info`)
      ]);
      setProducts(productsRes.data);
      setStoreInfo(storeRes.data[0]);
      setError(null);
    } catch (err) {
      setError('Failed to fetch data. Please make sure json-server is running.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addProduct = async (newProduct) => {
    try {
      const response = await axios.post(`${API_URL}/products`, {
        ...newProduct,
        id: Date.now(),
        in_stock: true
      });
      setProducts(prev => [...prev, response.data]);
      return { success: true, data: response.data };
    } catch (err) {
      setError('Failed to add product.');
      console.error('Add error:', err);
      return { success: false, error: err.message };
    }
  };

  const updateProductPrice = async (id, newPrice) => {
    try {
      const response = await axios.patch(`${API_URL}/products/${id}`, {
        price: parseFloat(newPrice)
      });
      setProducts(prev => prev.map(product => 
        product.id === id ? { ...product, price: response.data.price } : product
      ));
      return { success: true, data: response.data };
    } catch (err) {
      setError('Failed to update price.');
      console.error('Update error:', err);
      return { success: false, error: err.message };
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API_URL}/products/${id}`);
      setProducts(prev => prev.filter(product => product.id !== id));
      return { success: true };
    } catch (err) {
      setError('Failed to delete product.');
      console.error('Delete error:', err);
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    storeInfo,
    addProduct,
    updateProductPrice,
    deleteProduct,
    refetch: fetchProducts
  };
};