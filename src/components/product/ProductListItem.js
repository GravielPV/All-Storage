import React, { useCallback } from 'react';
import './ProductListItem.css';
import { formatPrice, truncateText, capitalize } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../ui/StarRating';
import Badge from '../ui/Badge';
import { FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi';

const ProductListItem = ({ product, onView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();
  const wishlisted = isInWishlist(product.id);

  const handleView = useCallback(() => onView(product), [product, onView]);

  const handleAddToCart = useCallback(() => {
    addToCart(product);
    addToast(`Added "${truncateText(product.title, 25)}" to cart`, 'success');
  }, [product, addToCart, addToast]);

  const handleToggleWishlist = useCallback(() => {
    toggleWishlist(product);
    addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', wishlisted ? 'info' : 'success');
  }, [product, toggleWishlist, wishlisted, addToast]);

  return (
    <article className="product-list-item">
      <div className="product-list-item__image-wrapper" onClick={handleView}>
        <img
          src={product.image}
          alt={product.title}
          className="product-list-item__image"
          loading="lazy"
        />
      </div>

      <div className="product-list-item__content" onClick={handleView}>
        <div className="product-list-item__header">
          <h3 className="product-list-item__title">{truncateText(product.title, 70)}</h3>
          <Badge variant="primary">{capitalize(product.category)}</Badge>
        </div>
        <p className="product-list-item__description">
          {truncateText(product.description, 150)}
        </p>
        <StarRating rate={product.rating.rate} count={product.rating.count} />
      </div>

      <div className="product-list-item__side">
        <span className="product-list-item__price">{formatPrice(product.price)}</span>
        <div className="product-list-item__actions">
          <button
            className="product-list-item__btn product-list-item__btn--cart"
            onClick={handleAddToCart}
            title="Add to cart"
          >
            <FiShoppingCart /> Add
          </button>
          <button
            className={`product-list-item__btn product-list-item__btn--wish ${wishlisted ? 'product-list-item__btn--wish-active' : ''}`}
            onClick={handleToggleWishlist}
            title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <FiHeart />
          </button>
          <button
            className="product-list-item__btn product-list-item__btn--view"
            onClick={handleView}
            title="View details"
          >
            <FiEye />
          </button>
        </div>
      </div>
    </article>
  );
};

export default React.memo(ProductListItem);
