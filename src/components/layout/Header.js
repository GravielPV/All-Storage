import React, { useState, useEffect } from 'react';
import './Header.css';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Header = () => {
  const { cartCount, cartTotal, toggleCart } = useCart();
  const { wishlistCount } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      {/* Top Bar */}
      <div className="header__topbar">
        <div className="header__topbar-container">
          <span>Free shipping on orders over $50</span>
          <div className="header__topbar-links">
            <span>Help & Support</span>
            <span className="header__topbar-divider">|</span>
            <span>Track Order</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="header__main">
        <div className="header__container">
          {/* Logo */}
          <div className="header__brand">
            <div className="header__logo">
              <span className="header__logo-mark">AS</span>
            </div>
            <div className="header__brand-text">
              <h1 className="header__title">All Storage</h1>
              <p className="header__subtitle">Premium E-Commerce</p>
            </div>
          </div>

          {/* Center Nav Links */}
          <nav className="header__center-nav">
            <a href="#products" className="header__nav-link header__nav-link--active">Store</a>
            <a href="#categories" className="header__nav-link">Categories</a>
            <a href="#deals" className="header__nav-link">
              Deals
              <span className="header__nav-badge">Hot</span>
            </a>
            <a href="#new" className="header__nav-link">New Arrivals</a>
          </nav>

          {/* Right Actions */}
          <div className="header__actions">
            <button className="header__action-btn" title="Account">
              <FiUser />
              <span className="header__action-label">Account</span>
            </button>

            <button className="header__action-btn" title="Wishlist">
              <FiHeart />
              <span className="header__action-label">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="header__badge header__badge--pink">{wishlistCount}</span>
              )}
            </button>

            <button className="header__action-btn header__action-btn--cart" onClick={toggleCart} title="Cart">
              <FiShoppingCart />
              <div className="header__cart-info">
                <span className="header__action-label">Cart</span>
                {cartCount > 0 && (
                  <span className="header__cart-total">${cartTotal.toFixed(2)}</span>
                )}
              </div>
              {cartCount > 0 && (
                <span className="header__badge">{cartCount}</span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="header__mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="header__mobile-nav">
          <a href="#products" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Store</a>
          <a href="#categories" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Categories</a>
          <a href="#deals" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Deals</a>
          <a href="#new" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>New Arrivals</a>
        </div>
      )}
    </header>
  );
};

export default React.memo(Header);
