import React, { useState } from 'react';
import './ProductModal.css';
import { formatPrice, capitalize } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../ui/StarRating';
import Badge from '../ui/Badge';
import QuantitySelector from '../ui/QuantitySelector';
import { FiX, FiHeart, FiShoppingCart, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';

const ProductModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const inStock = product.rating.count > 50;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`Added ${quantity}x "${product.title.substring(0, 25)}..." to cart`, 'success');
    setQuantity(1);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    onClose();
    toggleCart();
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    addToast(
      wishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      wishlisted ? 'info' : 'success'
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>
          <FiX />
        </button>

        <div className="modal__content">
          <div className="modal__image-section">
            <img src={product.image} alt={product.title} className="modal__image" />
          </div>

          <div className="modal__details">
            <Badge variant="primary">{capitalize(product.category)}</Badge>
            <h2 className="modal__title">{product.title}</h2>
            <p className="modal__description">{product.description}</p>

            <div className="modal__rating">
              <StarRating rate={product.rating.rate} count={product.rating.count} />
            </div>

            <div className="modal__price-section">
              <span className="modal__price">{formatPrice(product.price)}</span>
              <span className="modal__stock">
                {inStock ? (
                  <Badge variant="success">In Stock</Badge>
                ) : (
                  <Badge variant="warning">Low Stock</Badge>
                )}
              </span>
            </div>

            {/* Quantity + Actions */}
            <div className="modal__actions-row">
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
              <button
                className={`modal__wish-btn ${wishlisted ? 'modal__wish-btn--active' : ''}`}
                onClick={handleToggleWishlist}
              >
                <FiHeart /> {wishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>

            <div className="modal__buy-actions">
              <button className="modal__add-btn" onClick={handleAddToCart}>
                <FiShoppingCart /> Add to Cart
              </button>
              <button className="modal__buy-btn" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>

            {/* Trust Signals */}
            <div className="modal__trust">
              <span><FiTruck /> Free Shipping</span>
              <span><FiShield /> Secure Purchase</span>
              <span><FiRefreshCw /> Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductModal);
