import React from 'react';
import './QuantitySelector.css';
import { FiMinus, FiPlus } from 'react-icons/fi';

const QuantitySelector = ({ quantity, onChange, min = 1, max = 99, size = 'medium' }) => {
  const handleDecrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= min && val <= max) {
      onChange(val);
    }
  };

  return (
    <div className={`qty-selector qty-selector--${size}`}>
      <button
        className="qty-selector__btn"
        onClick={handleDecrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        <FiMinus />
      </button>
      <input
        className="qty-selector__input"
        type="number"
        value={quantity}
        onChange={handleInputChange}
        min={min}
        max={max}
      />
      <button
        className="qty-selector__btn"
        onClick={handleIncrement}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        <FiPlus />
      </button>
    </div>
  );
};

export default React.memo(QuantitySelector);
