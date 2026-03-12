import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';

export const SearchBar = ({ onSearch, placeholder = "Search products..." }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Debouncing effect
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchTerm, onSearch]);

  return (
    <div className="relative flex-1 max-w-md">
      <div className="absolute inset-y-0 left-0 search-icon-wrapper flex items-center pointer-events-none">
        <FiSearch className="h-5 w-5 text-slate-400" />
      </div>
      <input
        type="text"
        className="input-field search-input"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};