import React from 'react';
import './FilterPanel.css';
import { capitalize } from '../../utils/helpers';
import { FiRotateCcw } from 'react-icons/fi';

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating-desc', label: 'Rating: Best First' },
  { value: 'rating-asc', label: 'Rating: Low First' },
  { value: 'name-asc', label: 'Name: A → Z' },
  { value: 'name-desc', label: 'Name: Z → A' },
];

const FilterPanel = ({
  categories,
  filters,
  sortBy,
  onFilterChange,
  onSortChange,
  onReset,
  filteredCount,
  totalCount,
}) => {
  return (
    <div className="filter-panel">
      <div className="filter-panel__group">
        <label className="filter-panel__label">Category</label>
        <select
          className="filter-panel__select"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {capitalize(cat)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-panel__group">
        <label className="filter-panel__label">Sort By</label>
        <select
          className="filter-panel__select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-panel__group filter-panel__group--price">
        <label className="filter-panel__label">Price Range</label>
        <div className="filter-panel__range">
          <input
            type="number"
            className="filter-panel__input"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => onFilterChange('minPrice', e.target.value)}
            min="0"
          />
          <span className="filter-panel__separator">–</span>
          <input
            type="number"
            className="filter-panel__input"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
            min="0"
          />
        </div>
      </div>

      <div className="filter-panel__group">
        <label className="filter-panel__label">Min Rating</label>
        <select
          className="filter-panel__select"
          value={filters.minRating}
          onChange={(e) => onFilterChange('minRating', e.target.value)}
        >
          <option value="">Any Rating</option>
          <option value="4">4+ Stars</option>
          <option value="3">3+ Stars</option>
          <option value="2">2+ Stars</option>
          <option value="1">1+ Stars</option>
        </select>
      </div>

      <div className="filter-panel__actions">
        <button className="filter-panel__reset" onClick={onReset}>
          <FiRotateCcw /> Reset
        </button>
        <span className="filter-panel__count">
          {filteredCount} of {totalCount} products
        </span>
      </div>
    </div>
  );
};

export default React.memo(FilterPanel);
