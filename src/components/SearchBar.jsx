import React, { useState, useRef, useEffect } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [searchInput, setSearchInput] = useState('');
  const searchId = useRef(`search-${Math.random()}`);
  const inputRef = useRef(null);
  
  useEffect(() => {
    // Focus search input on mount
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  
  const handleChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  };
  
  const handleClear = () => {
    setSearchInput('');
    onSearch('');
    inputRef.current.focus();
  };
  
  return (
    <div className="search-container">
      <label htmlFor={searchId.current} className="search-label">
        🔍 Search Products
      </label>
      <div className="search-input-wrapper">
        <input
          ref={inputRef}
          id={searchId.current}
          type="text"
          placeholder="Search by name, description, or origin..."
          value={searchInput}
          onChange={handleChange}
          className="search-input"
        />
        {searchInput && (
          <button onClick={handleClear} className="clear-button" aria-label="Clear search">
            ✕
          </button>
        )}
      </div>
      {searchInput && (
        <div className="search-info">
          Showing results for: <strong>"{searchInput}"</strong>
        </div>
      )}
    </div>
  );
};

export default SearchBar;