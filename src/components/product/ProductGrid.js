import React from 'react';
import './ProductGrid.css';
import ProductCard from './ProductCard';
import ProductListItem from './ProductListItem';

const ProductGrid = ({ products, viewMode, onView }) => {
  if (products.length === 0) {
    return (
      <div className="product-grid__empty">
        <div className="product-grid__empty-icon">📦</div>
        <h3>No products found</h3>
        <p>Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="product-list">
        {products.map((product) => (
          <ProductListItem
            key={product.id}
            product={product}
            onView={onView}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onView={onView}
        />
      ))}
    </div>
  );
};

export default React.memo(ProductGrid);
