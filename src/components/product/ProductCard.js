import React, { useCallback } from 'react';
import './ProductCard.css';
import { formatPrice, truncateText, capitalize } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../ui/StarRating';
import Badge from '../ui/Badge';
import { FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi';

const ProductCard = ({ product, onView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();
  const wishlisted = isInWishlist(product.id);

  const handleView = useCallback(() => onView(product), [product, onView]);

  const handleAddToCart = useCallback((e) => {
    e.stopPropagation();
    addToCart(product);
    addToast(`Added "${truncateText(product.title, 25)}" to cart`, 'success');
  }, [product, addToCart, addToast]);

  const handleToggleWishlist = useCallback((e) => {
    e.stopPropagation();
    toggleWishlist(product);
    addToast(
      wishlisted
        ? `Removed from wishlist`
        : `Added to wishlist`,
      wishlisted ? 'info' : 'success'
    );
  }, [product, toggleWishlist, wishlisted, addToast]);

  return (
    <article className="product-card" onClick={handleView}>
      <div className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
          loading="lazy"
        />
        <Badge variant="primary">{capitalize(product.category)}</Badge>
        <button
          className={`product-card__wish-btn ${wishlisted ? 'product-card__wish-btn--active' : ''}`}
          onClick={handleToggleWishlist}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <FiHeart />
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title" title={product.title}>
          {truncateText(product.title, 50)}
        </h3>
        <p className="product-card__description">
          {truncateText(product.description, 90)}
        </p>

        <div className="product-card__meta">
          <StarRating rate={product.rating.rate} count={product.rating.count} />
        </div>

        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <div className="product-card__actions">
            <button
              className="product-card__btn product-card__btn--view"
              onClick={(e) => { e.stopPropagation(); handleView(); }}
              title="Quick view"
            >
              <FiEye />
            </button>
            <button
              className="product-card__btn product-card__btn--cart"
              onClick={handleAddToCart}
              title="Add to cart"
            >
              <FiShoppingCart />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default React.memo(ProductCard);
