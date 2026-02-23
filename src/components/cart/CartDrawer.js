import React from 'react';
import './CartDrawer.css';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice, truncateText } from '../../utils/helpers';
import QuantitySelector from '../ui/QuantitySelector';
import { FiX, FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';

const CartDrawer = () => {
  const { items, isOpen, cartCount, cartTotal, removeFromCart, updateQuantity, clearCart, setCartOpen } = useCart();
  const { addToast } = useToast();

  const handleRemove = (item) => {
    removeFromCart(item.id);
    addToast(`Removed "${truncateText(item.title, 30)}" from cart`, 'info');
  };

  const handleClear = () => {
    clearCart();
    addToast('Cart cleared', 'info');
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    addToast(`Order placed! Total: ${formatPrice(cartTotal)}`, 'success');
    clearCart();
    setCartOpen(false);
  };

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={() => setCartOpen(false)} />}
      <aside className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}>
        {/* Header */}
        <div className="cart-drawer__header">
          <div className="cart-drawer__header-left">
            <FiShoppingBag />
            <h2>Shopping Cart</h2>
            {cartCount > 0 && <span className="cart-drawer__badge">{cartCount}</span>}
          </div>
          <button className="cart-drawer__close" onClick={() => setCartOpen(false)}>
            <FiX />
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <FiShoppingBag className="cart-drawer__empty-icon" />
              <h3>Your cart is empty</h3>
              <p>Start adding products to your cart!</p>
              <button className="cart-drawer__shop-btn" onClick={() => setCartOpen(false)}>
                Continue Shopping <FiArrowRight />
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__items">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item__image-wrapper">
                    <img src={item.image} alt={item.title} className="cart-item__image" />
                  </div>
                  <div className="cart-item__details">
                    <h4 className="cart-item__title">{truncateText(item.title, 45)}</h4>
                    <span className="cart-item__price">{formatPrice(item.price)}</span>
                    <div className="cart-item__controls">
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(qty) => updateQuantity(item.id, qty)}
                        size="small"
                      />
                      <span className="cart-item__subtotal">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button className="cart-item__remove" onClick={() => handleRemove(item)} title="Remove">
                    <FiTrash2 />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span>Subtotal ({cartCount} items)</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="cart-drawer__summary-row">
                <span>Shipping</span>
                <span className="cart-drawer__free">Free</span>
              </div>
              <div className="cart-drawer__summary-row cart-drawer__summary-row--total">
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
            </div>
            <button className="cart-drawer__checkout" onClick={handleCheckout}>
              Proceed to Checkout — {formatPrice(cartTotal)}
            </button>
            <button className="cart-drawer__clear" onClick={handleClear}>
              <FiTrash2 /> Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
