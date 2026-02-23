import React from 'react';
import './SearchBar.css';
import { FiSearch, FiX } from 'react-icons/fi';

const SearchBar = ({ value, onChange, placeholder = 'Search products...' }) => {
  return (
    <div className="search-bar">
      <FiSearch className="search-bar__icon" />
      <input
        type="text"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button className="search-bar__clear" onClick={() => onChange('')}>
          <FiX />
        </button>
      )}
    </div>
  );
};

export default React.memo(SearchBar);
