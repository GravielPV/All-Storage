import React from 'react';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import Dashboard from './pages/Dashboard/Dashboard';
import './styles/global.css';

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <ProductProvider>
            <Header />
            <Dashboard />
            <Footer />
            <CartDrawer />
          </ProductProvider>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
